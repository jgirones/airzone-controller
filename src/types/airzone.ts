export interface Zone {
  systemID: number;
  zoneID: number;
  name: string;
  on: 0 | 1;
  double_sp: number;
  coolsetpoint: number;
  coolmaxtemp: number;
  coolmintemp: number;
  heatsetpoint: number;
  heatmaxtemp: number;
  heatmintemp: number;
  consumption_ue: number;
  disch_comp_temp_ue: number;
  exch_heat_temp_iu: number;
  exch_heat_temp_ue: number;
  pe_ue: number;
  ext_temp: number;
  temp_return: number;
  work_temp: number;
  maxTemp: number;
  minTemp: number;
  setpoint: number;
  roomTemp: number;
  humidity?: number;
  sleep: number;
  temp_step: number;
  modes: number[];
  mode: number;
  speed_values: number[];
  speeds: number;
  speed_type: number;
  speed: number;
  slats_vertical: number;
  slats_horizontal: number;
  slats_vswing: number;
  slats_hswing: number;
  units: 0 | 1;
  errors: string[];
  air_demand: 0 | 1;
  cold_demand: 0 | 1;
  heat_demand: 0 | 1;
  open_window: 0 | 1;
  heatangle?: number;
  coldangle?: number;
  heat_angle_values?: number[];
  cold_angle_values?: number[];
  heat_angle_conf?: number;
  cold_angle_conf?: number;
}

export interface HvacApiResponse {
  data: Zone[];
}

export type ZonePatchableKey = keyof Pick<
  Zone,
  | 'on'
  | 'setpoint'
  | 'mode'
  | 'speed'
  | 'sleep'
  | 'slats_vertical'
  | 'slats_horizontal'
  | 'slats_vswing'
  | 'slats_hswing'
  | 'heatangle'
  | 'coldangle'
>;

export type ZoneUpdatePayload = {
  systemID: number;
  zoneID: number;
} & Partial<Pick<Zone, ZonePatchableKey>>;
