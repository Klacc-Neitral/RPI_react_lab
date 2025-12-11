export type ReviewUser = {
    name: string;
    avatarUrl: string;
};

export type Review = {
    id: string;
    offerId: string;
    rating: number;
    comment: string;
    date: string;
    user: ReviewUser;
};
