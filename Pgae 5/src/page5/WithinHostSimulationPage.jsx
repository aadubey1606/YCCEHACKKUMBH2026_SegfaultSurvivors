import React, { useState, useEffect, useMemo } from 'react';
import {
  DEFAULT_PRESET_KEY,
  DEMO_PATHOGEN_PRESETS,
} from './data/demoSimulationProfiles';
import { fetchSimulationPreset } from './services/simulationApi';
import {
  runCoupledOdeSimulation,
  exportSimulationCsv,
} from './services/odeSolver';
import SimulationHeaderBanner from './components/SimulationHeaderBanner';
import OrganOverviewCards from './components/OrganOverviewCards';
import InfectionDynamicsChart from './components/InfectionDynamicsChart';
import HumanOrganVisualizer from './components/HumanOrganVisualizer';
import SimulationParametersPanel from './components/SimulationParametersPanel';
import OrganTransferDiagram from './components/OrganTransferDiagram';
import SimulationSummaryPanel from './components/SimulationSummaryPanel';

export default function WithinHostSimulationPage() {
  const [presetKey, setPresetKey] = useState(DEFAULT_PRESET_KEY);
  const [presetMeta, setPresetMeta] = useState(
    DEMO_PATHOGEN_PRESETS[DEFAULT_PRESET_KEY]
  );

  // Draft parameters controlled by sliders; committedParams drives the active ODE run
  const [draftParams, setDraftParams] = useState(
    DEMO_PATHOGEN_PRESETS[DEFAULT_PRESET_KEY].params
  );
  const [committedParams, setCommittedParams] = useState(
    DEMO_PATHOGEN_PRESETS[DEFAULT_PRESET_KEY].params
  );

  const [selectedOrgan, setSelectedOrgan] = useState('lung');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackHour, setPlaybackHour] = useState(null);

  // Load preset when pathogen selection changes
  useEffect(() => {
    let cancelled = false;
    fetchSimulationPreset(presetKey).then((data) => {
      if (cancelled) return;
      setPresetMeta(data);
      setDraftParams(data.params);
      setCommittedParams(data.params);
      setIsPlaying(false);
      setPlaybackHour(null);
    });
    return () => {
      cancelled = true;
    };
  }, [presetKey]);

  // Execute actual RK4 ODE integration whenever committedParams or preset changes
  const simResult = useMemo(
    () => runCoupledOdeSimulation(committedParams, presetKey),
    [committedParams, presetKey]
  );

  // Playback cursor progression for Pause / Resume
  useEffect(() => {
    if (!isPlaying) return undefined;
    const maxHour = simResult?.summary?.durationHours || 168;
    const interval = setInterval(() => {
      setPlaybackHour((prev) => {
        const next = prev === null ? 0 : prev + 2;
        if (next >= maxHour) {
          setIsPlaying(false);
          return maxHour;
        }
        return next;
      });
    }, 90);
    return () => clearInterval(interval);
  }, [isPlaying, simResult]);

  const activePoint = useMemo(() => {
    const series = simResult?.series || [];
    if (!series.length) return null;
    if (playbackHour === null) return series[series.length - 1];
    return (
      series.find((pt) => pt.timeHours >= playbackHour) ||
      series[series.length - 1]
    );
  }, [simResult, playbackHour]);

  const hasPendingChanges = useMemo(
    () => JSON.stringify(draftParams) !== JSON.stringify(committedParams),
    [draftParams, committedParams]
  );

  const handleParamChange = (key, rawValue) => {
    const numeric = Number.isFinite(rawValue) ? rawValue : 0;
    setDraftParams((prev) => ({ ...prev, [key]: numeric }));
  };

  const handleRunSimulation = () => {
    setCommittedParams({ ...draftParams });
    setPlaybackHour(null);
    setIsPlaying(false);
  };

  const handleResetParameters = () => {
    const base =
      DEMO_PATHOGEN_PRESETS[presetKey]?.params || presetMeta.params;
    setDraftParams({ ...base });
    setCommittedParams({ ...base });
    setPlaybackHour(null);
    setIsPlaying(false);
  };

  const handleTogglePlay = () => {
    const maxHour = simResult?.summary?.durationHours || 168;
    if (!isPlaying && (playbackHour === null || playbackHour >= maxHour)) {
      setPlaybackHour(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleExportCsv = () => {
    exportSimulationCsv({
      pathogenName: presetMeta.pathogenName,
      params: committedParams,
      rates: simResult.rates,
      series: simResult.series,
      isDemoData: presetMeta.isDemoData,
    });
  };

  return (
    <div className="space-y-6">
      <SimulationHeaderBanner
        presetKey={presetKey}
        onPresetChange={setPresetKey}
        isDemoData={presetMeta.isDemoData}
        dataSourceLabel={presetMeta.dataSourceLabel}
        hasPendingChanges={hasPendingChanges}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onRunSimulation={handleRunSimulation}
        onResetParameters={handleResetParameters}
        onExportCsv={handleExportCsv}
      />

      <OrganOverviewCards
        simResult={simResult}
        activePoint={activePoint}
        selectedOrgan={selectedOrgan}
        onSelectOrgan={setSelectedOrgan}
        isDemoData={presetMeta.isDemoData}
      />

      {/* Main Chart + Human Organ Schematic */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <InfectionDynamicsChart
            simResult={simResult}
            selectedOrgan={selectedOrgan}
            playbackHour={playbackHour}
            isDemoData={presetMeta.isDemoData}
            dataSourceLabel={presetMeta.dataSourceLabel}
          />
        </div>

        <div className="xl:col-span-4">
          <HumanOrganVisualizer
            selectedOrgan={selectedOrgan}
            onSelectOrgan={setSelectedOrgan}
            simResult={simResult}
            activePoint={activePoint}
            isDemoData={presetMeta.isDemoData}
          />
        </div>
      </div>

      {/* Lower 3-Panel Row: Parameters | Transfer Diagram | Summary & CSV Export */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-12">
        <div className="xl:col-span-4">
          <SimulationParametersPanel
            draftParams={draftParams}
            onParamChange={handleParamChange}
            hasPendingChanges={hasPendingChanges}
            onRunSimulation={handleRunSimulation}
            onResetParameters={handleResetParameters}
          />
        </div>

        <div className="xl:col-span-4">
          <OrganTransferDiagram
            rates={simResult.rates}
            selectedOrgan={selectedOrgan}
            onSelectOrgan={setSelectedOrgan}
          />
        </div>

        <div className="lg:col-span-2 xl:col-span-4">
          <SimulationSummaryPanel
            simResult={simResult}
            isDemoData={presetMeta.isDemoData}
            dataSourceLabel={presetMeta.dataSourceLabel}
            onExportCsv={handleExportCsv}
          />
        </div>
      </div>
    </div>
  );
}
