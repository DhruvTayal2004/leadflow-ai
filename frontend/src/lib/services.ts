import prisma from './prisma';

export const LeadService = {
  async getAllLeads() {
    return await prisma.lead.findMany({
      orderBy: { createdAt: 'desc' },
      include: { campaign: true }
    });
  },

  async createLead(data) {
    return await prisma.lead.create({
      data
    });
  },

  async getLeadsByCampaign(campaignId) {
    return await prisma.lead.findMany({
      where: { campaignId },
      orderBy: { createdAt: 'desc' }
    });
  }
};

export const CampaignService = {
  async getAllCampaigns() {
    return await prisma.campaign.findMany({
      orderBy: { createdAt: 'desc' },
      include: { leads: true }
    });
  },

  async createCampaign(data) {
    return await prisma.campaign.create({
      data
    });
  },

  async updateCampaignStatus(id, status) {
    return await prisma.campaign.update({
      where: { id },
      data: { status }
    });
  }
};
