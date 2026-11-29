import React, { useRef, useState } from 'react';
import { BookmarkPlus, Download, GitCompare, Trash2, Upload } from 'lucide-react';
import { TranslationBundle } from '../lib/i18nTypes';
import {
  formatCurrency,
  runSolarSimulation,
  SolarInputs,
} from '../lib/solarEngine';
import {
  exportBundleToJson,
  parseImportedBundle,
  SavedScenario,
} from '../lib/storage';

interface SavedScenariosPanelProps {
  activeInputs: SolarInputs;
  notes: string;
  onNotesChange: (next: string) => void;
  scenarios: SavedScenario[];
  onSaveScenario: (name: string, notes: string) => void;
  onLoadScenario: (inputs: SolarInputs) => void;
  onDeleteScenario: (id: string) => void;
  onImportBundle: (data: {
    activeInputs?: SolarInputs;
    notes?: string;
    scenarios: SavedScenario[];
  }) => void;
  compareScenarioId: string | null;
  onToggleCompare: (id: string | null) => void;
  t: TranslationBundle;
}

export const SavedScenariosPanel: React.FC<SavedScenariosPanelProps> = ({
  activeInputs,
  notes,
  onNotesChange,
  scenarios,
  onSaveScenario,
  onLoadScenario,
  onDeleteScenario,
  onImportBundle,
  compareScenarioId,
  onToggleCompare,
  t,
}) => {
  const [nameInput, setNameInput] = useState('');
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const label =
      nameInput.trim() ||
      `${activeInputs.solarPowerKwp.toFixed(1)} kWp · ${activeInputs.batteryCapacityKwh.toFixed(1)} kWh`;
    onSaveScenario(label, notes);
    setNameInput('');
  };

  const handleExportJson = () => {
    const json = exportBundleToJson(activeInputs, notes, scenarios);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `roofsolarcue-scenarios-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = parseImportedBundle(String(reader.result || ''));
        onImportBundle(parsed);
        setStatusMsg({ type: 'ok', text: t.savedImportSuccess });
      } catch {
        setStatusMsg({ type: 'err', text: t.savedImportError });
      }
      if (fileRef.current) fileRef.current.value = '';
    };
    reader.readAsText(file);
  };

  const comparedScenario = scenarios.find((s) => s.id === compareScenarioId) || null;
  const comparedSim = comparedScenario ? runSolarSimulation(comparedScenario.inputs) : null;
  const activeSim = runSolarSimulation(activeInputs);

  return (
    <section
      id="saved"
      aria-labelledby="saved-heading"
      className="no-print mt-10 bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <div>
          <h2 id="saved-heading" className="text-xl font-bold text-[#0F172A] tracking-tight">
            {t.savedTitle}
          </h2>
          <p className="text-sm text-[#475569] mt-1">{t.savedSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.savedExportJsonBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.savedImportJsonBtn}</span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {statusMsg && (
        <div
          className={`mt-3 px-3 py-2 rounded-lg text-xs font-medium border ${
            statusMsg.type === 'ok'
              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
              : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {/* Save Form + Notes */}
      <form onSubmit={handleSave} className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-3">
        <input
          type="text"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          placeholder={t.savedNamePlaceholder}
          className="lg:col-span-4 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A] focus:outline-none focus:border-[#1E40AF]"
        />
        <input
          type="text"
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder={t.savedNotesPlaceholder}
          className="lg:col-span-6 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A] focus:outline-none focus:border-[#1E40AF]"
        />
        <button
          type="submit"
          className="lg:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] transition-colors cursor-pointer whitespace-nowrap"
        >
          <BookmarkPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.savedSaveBtn}</span>
        </button>
      </form>

      {/* Active Side-by-Side Comparison Banner */}
      {comparedScenario && comparedSim && (
        <div className="mt-5 p-4 rounded-xl bg-[#F8FAFC] border border-[#1E40AF]/30">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <p className="text-xs font-bold text-[#1E40AF]">
              {t.comparingBannerTitle} <span className="text-[#0F172A]">{comparedScenario.name}</span>
            </p>
            <button
              type="button"
              onClick={() => onToggleCompare(null)}
              className="text-xs font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer"
            >
              {t.savedStopCompareBtn}
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono-tabular">
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-2.5">
              <div className="text-[#64748B] font-sans">{t.labelSolarPower}</div>
              <div className="font-bold text-[#0F172A] mt-0.5">
                {activeInputs.solarPowerKwp.toFixed(1)} vs {comparedScenario.inputs.solarPowerKwp.toFixed(1)} {t.unitKwp}
              </div>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-2.5">
              <div className="text-[#64748B] font-sans">{t.labelBatteryCapacity}</div>
              <div className="font-bold text-[#0F172A] mt-0.5">
                {activeInputs.batteryCapacityKwh.toFixed(1)} vs {comparedScenario.inputs.batteryCapacityKwh.toFixed(1)} {t.unitKwh}
              </div>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-2.5">
              <div className="text-[#64748B] font-sans">{t.kpiAnnualSavings}</div>
              <div className="font-bold text-[#059669] mt-0.5">
                {formatCurrency(activeSim.withBattery.annualTotalSavings, activeInputs.currency, 0)} vs{' '}
                {formatCurrency(comparedSim.withBattery.annualTotalSavings, comparedScenario.inputs.currency, 0)}
              </div>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-2.5">
              <div className="text-[#64748B] font-sans">{t.kpiPaybackYears}</div>
              <div className="font-bold text-[#1E40AF] mt-0.5">
                {activeSim.withBattery.realisticPaybackYears?.toFixed(1) ?? '—'} vs{' '}
                {comparedSim.withBattery.realisticPaybackYears?.toFixed(1) ?? '—'} {t.unitYears}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Saved List */}
      {scenarios.length === 0 ? (
        <p className="mt-5 text-sm text-[#64748B] py-4 border-t border-[#E2E8F0]">
          {t.savedEmpty}
        </p>
      ) : (
        <div className="mt-5 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
          {scenarios.map((sc) => {
            const sim = runSolarSimulation(sc.inputs);
            const isComparing = compareScenarioId === sc.id;
            return (
              <div
                key={sc.id}
                className="py-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#0F172A] truncate">
                    {sc.name}
                  </div>
                  <div className="text-xs text-[#475569] font-mono-tabular mt-0.5 flex flex-wrap items-center gap-x-2">
                    <span>{sc.inputs.solarPowerKwp.toFixed(1)} {t.unitKwp}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sc.inputs.batteryCapacityKwh.toFixed(1)} {t.unitKwh}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sc.inputs.roofTiltDeg}° {t.orientations[sc.inputs.roofOrientation]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#059669] font-semibold">
                      {formatCurrency(sim.withBattery.annualTotalSavings, sc.inputs.currency, 0)}/{t.unitYear}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {sim.withBattery.realisticPaybackYears?.toFixed(1) ?? '—'} {t.unitYears}
                    </span>
                  </div>
                  {sc.notes && (
                    <p className="text-xs text-[#64748B] mt-1 truncate max-w-2xl">
                      {sc.notes}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onLoadScenario(sc.inputs)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {t.savedLoadBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleCompare(isComparing ? null : sc.id)}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      isComparing
                        ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#1E40AF]'
                    }`}
                  >
                    <GitCompare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isComparing ? t.savedStopCompareBtn : t.savedCompareBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteScenario(sc.id)}
                    aria-label={t.savedDeleteBtn}
                    className="p-1.5 rounded-lg text-[#64748B] hover:text-[#DC2626] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
