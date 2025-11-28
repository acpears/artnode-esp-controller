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
  type: ParamTypeEnum;
  maxValue: number;
}

export enum ParamTypeEnum {
  PERCENTAGE,
  DEGREES,
  BOOLEAN,
  STEPS,
}

export interface PatternType {
  id: number;
  name: string;
}