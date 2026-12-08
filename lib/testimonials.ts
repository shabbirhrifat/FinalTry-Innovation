type IdentityImage = {
  src: string;
  alt: string;
};

export interface Testimonial {
  id: string;
  companyName: string;
  projectCategory: string;
  testimonial: string;
  initials: string;
  clientName?: string;
  designation?: string;
  projectHref?: string;
  avatar?: IdentityImage;
  logo?: IdentityImage;
}

type ApprovedTestimonial = Testimonial & {
  approvalStatus: "approved";
  published: boolean;
};

// Add entries here only after the quote, attribution, and any image are approved.
export const approvedTestimonials: readonly ApprovedTestimonial[] = [];
