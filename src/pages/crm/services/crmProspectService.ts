import { supabase, isSupabaseConfigured } from "../../../lib/supabase";
import type { ProspectLead, PipelineStageId } from "../types";
import { INITIAL_PROSPECTS } from "../data/initialProspects";
import { resolveLeadScore } from "../utils/deterministicScoring";
import { resolveFollowUpMessage } from "../utils/followUpGenerator";
import { mergeProspectState } from "./prospectStateMerge.mjs";

const STORAGE_KEY = "crm_prospect_leads_v23";

function hydrateDeterministicFields(lead: ProspectLead): ProspectLead {
  const computed = resolveLeadScore(lead);
  return {
    ...lead,
    opportunityClass: computed.classLabel,
    deterministicScore: computed.score,
    deterministicBreakdown: computed.breakdown.signalsTriggered,
    blocoFollowUp: resolveFollowUpMessage(lead),
  };
}

export const crmProspectService = {
  async getLeads(): Promise<ProspectLead[]> {
    // Mutable stage and notes are remote; descriptive prospect data remains source-controlled.
    if (isSupabaseConfigured) {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          const { data, error } = await supabase
            .from("crm_prospect_states")
            .select("lead_id,stage,notes,updated_at");
          if (error) throw error;
          const merged = mergeProspectState(INITIAL_PROSPECTS, data || []);
          const hydrated = merged.map(hydrateDeterministicFields);
          this.saveLocal(hydrated);
          return hydrated;
        }
      } catch (e) {
        console.warn("Aviso ao carregar do Supabase; usando armazenamento local:", e);
      }
    }

    // 2. Fallback para LocalStorage (preserva stage e notes manuais + injeta novos leads + hidrata score determinístico)
    if (typeof window !== "undefined") {
      try {
        const cached = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("crm_prospect_leads_v22") || localStorage.getItem("crm_prospect_leads_v21");
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const initialMap = new Map(INITIAL_PROSPECTS.map(p => [p.id, p]));
            const hydratedExisting = parsed.map((cachedLead: any) => {
              const fresh = initialMap.get(cachedLead.id);
              const base: ProspectLead = fresh
                ? {
                    ...fresh,
                    stage: cachedLead.stage ?? fresh.stage,
                    notes:
                      cachedLead.notes !== undefined && cachedLead.notes !== ""
                        ? cachedLead.notes
                        : fresh.notes,
                    contactedAt: cachedLead.contactedAt || fresh.contactedAt,
                    updatedAt: cachedLead.updatedAt || fresh.updatedAt,
                  }
                : cachedLead;
              return hydrateDeterministicFields(base);
            });

            const existingIds = new Set(parsed.map((p: any) => p.id));
            const newLeadsToAdd = INITIAL_PROSPECTS
              .filter(p => !existingIds.has(p.id))
              .map(hydrateDeterministicFields);

            const merged = [...hydratedExisting, ...newLeadsToAdd];
            this.saveLocal(merged);
            return merged;
          }
        }
      } catch (e) {
        console.warn("Erro ao ler do localStorage:", e);
      }
    }

    // 3. Carga padrão inicial com os perfis auditados e pontuados deterministicamente
    const hydratedInitial = INITIAL_PROSPECTS.map(hydrateDeterministicFields);
    this.saveLocal(hydratedInitial);
    return hydratedInitial;
  },

  mergeWithInitial(remoteLeads: ProspectLead[]): ProspectLead[] {
    const map = new Map<string, ProspectLead>();
    INITIAL_PROSPECTS.forEach(p => map.set(p.id, hydrateDeterministicFields(p)));
    remoteLeads.forEach(r => {
      const existing = map.get(r.id);
      if (existing) {
        map.set(
          r.id,
          hydrateDeterministicFields({
            ...existing,
            stage: r.stage || existing.stage,
            notes: r.notes !== undefined && r.notes !== "" ? r.notes : existing.notes,
            updatedAt: r.updatedAt || existing.updatedAt,
          })
        );
      } else {
        map.set(r.id, hydrateDeterministicFields(r));
      }
    });
    const merged = Array.from(map.values());
    this.saveLocal(merged);
    return merged;
  },

  async updateLeadStage(leadId: string, stage: PipelineStageId): Promise<void> {
    const currentLeads = await this.getLeads();
    const updated = currentLeads.map(l =>
      l.id === leadId ? hydrateDeterministicFields({ ...l, stage, updatedAt: new Date().toISOString() }) : l
    );
    this.saveLocal(updated);

    if (isSupabaseConfigured) {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return;
        const current = updated.find((lead) => lead.id === leadId);
        if (!current) return;
        const { error } = await supabase.from("crm_prospect_states").upsert({
          lead_id: leadId,
          stage,
          notes: current.notes || "",
          updated_at: current.updatedAt,
        }, { onConflict: "lead_id" });
        if (error) throw error;
      } catch (e) {
        console.warn("Não foi possível sincronizar estágio com Supabase:", e);
      }
    }
  },

  async updateLeadNotes(leadId: string, notes: string): Promise<void> {
    const currentLeads = await this.getLeads();
    const updated = currentLeads.map(l =>
      l.id === leadId ? { ...l, notes, updatedAt: new Date().toISOString() } : l
    );
    this.saveLocal(updated);

    if (isSupabaseConfigured) {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return;
        const current = updated.find((lead) => lead.id === leadId);
        if (!current) return;
        const { error } = await supabase.from("crm_prospect_states").upsert({
          lead_id: leadId,
          stage: current.stage,
          notes,
          updated_at: current.updatedAt,
        }, { onConflict: "lead_id" });
        if (error) throw error;
      } catch (e) {
        console.warn("Não foi possível sincronizar observação com Supabase:", e);
      }
    }
  },

  saveLocal(leads: ProspectLead[]) {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
      } catch (e) {
        console.warn("Erro ao salvar no localStorage:", e);
      }
    }
  },

  async resetToInitial(): Promise<ProspectLead[]> {
    const hydratedInitial = INITIAL_PROSPECTS.map(hydrateDeterministicFields);
    this.saveLocal(hydratedInitial);
    return hydratedInitial;
  }
};
