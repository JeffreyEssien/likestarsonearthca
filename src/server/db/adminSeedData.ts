import type {
  AdminCampaign,
  AdminPromoCode,
  AdminSiteSettings,
} from "@/lib/adminTypes";

export function createAdminOpsDefaults(): {
  promos: AdminPromoCode[];
  settings: AdminSiteSettings;
  campaigns: AdminCampaign[];
} {
  return {
    promos: [
      {
        id: "prm-welcome10",
        code: "WELCOME10",
        discountType: "percent",
        discountValue: 10,
        description: "10% off for new Bedford families",
        uses: 0,
        active: true,
        createdAt: new Date().toISOString().slice(0, 10),
      },
    ],
    settings: {
      hstRate: 0.14,
      siblingDiscount: 0.1,
      playPrices: { "50": 18, "90": 25, "120": 32 },
      clubPrices: {
        afterSchoolDay: 30,
        afterSchoolMonth: 480,
        story: 25,
        beats: 30,
        arts: 30,
        lego: 30,
        neon: 30,
      },
      bundlePrice: 200,
      membershipPrice: 49.99,
    },
    campaigns: [],
  };
}
