export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  altText: string;
}

export interface CompanyValue {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface CompanyData {
  team: TeamMember[];
  values: CompanyValue[];
}
