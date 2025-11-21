export interface GroupType {
  id: number;
  name: string;
  brightnessParam: number;
  speedParam: number;
  params: ParamType[];
}

export interface ParamType {
  id: number;
  name: string;
  value: number;
}

export interface PatternType {
  id: number;
  name: string;
}