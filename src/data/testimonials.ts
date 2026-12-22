export type Testimonial = {
  quote: string
  name: string
  role: string
  programme: string
  year: string
}

export const testimonials: Testimonial[] = [
  {
    quote: "The digital literacy workshop gave me the confidence to use a computer for the first time. I can now apply for jobs online and help my younger sister with her schoolwork.",
    name: "Learner name", // placeholder
    role: "Digital Literacy participant",
    programme: "Digital Literacy",
    year: "2026",
  },
  ...
]