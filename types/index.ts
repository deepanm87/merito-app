export enum TestimonialStatus {
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
}

export interface Peep {
  id: number
  title: string
  image: string
}
