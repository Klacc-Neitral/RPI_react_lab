import { Review } from "../types/review";

export const reviews: Review[] = [
  {
    id: "review-1",
    offerId: "apt-002",
    rating: 4,
    comment: "A serene and inviting location that is concealed by a river.",
    date: "2019-04-24",
    user: {
      name: "Max",
      avatarUrl: "/img/avatar-max.jpg",
    },
  },
  {
    id: "review-2",
    offerId: "apt-002",
    rating: 5,
    comment: "The location is excellent, and the apartment is very clean.",
    date: "2020-06-15",
    user: {
      name: "Mikaela",
      avatarUrl: "/img/avatar-angelina.jpg",
    },
  },
  {
    id: "review-3",
    offerId: "apt-003",
    rating: 3,
    comment: "A pleasant location, though it could be less noisy at night.",
    date: "2021-01-10",
    user: {
      name: "Andrey",
      avatarUrl: "/img/avatar-max.jpg",
    },
  },
];
