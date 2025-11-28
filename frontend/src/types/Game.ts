export interface Level {
  id: number;
  name: string;
  description: string;
  rule: (index: number) => boolean;
}
