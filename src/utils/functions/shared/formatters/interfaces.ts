export interface IInviteAgencyRequestData {
  agencyEmail: string;
  funnelTypes: string[];
  funnelSubTypes: string[];
  platforms: string[];
  categories: string[];
  websites: string[];
  articles: string[];
}

export interface ISubFunnelId {
  id: string;
  name: string;
}

export interface IFunnelSubTypeData {
  funnelTypeId: string;
  subFunnelIds: ISubFunnelId[];
}

export interface IInviteAgencyResponseData {
  invitationLink: {
    agencyEmail: string;
    funnelData: {
      funnelTypes: ISubFunnelId[];
      subFunnelTypes: IFunnelSubTypeData[];
      platforms: string[];
      categories: string[];
      websites: string[];
      funnels: string[];
    };
  };
}
