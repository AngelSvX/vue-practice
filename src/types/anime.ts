export interface Anime {
    mal_id: number;
    url: string;
    score: number;
    synopsis: string;
    images: {
        jpg: {
            image_url: string;
            small_image_url: string;
            large_image_url: string;
        };
        webp: {
            image_url: string;
            small_image_url: string;
            large_image_url: string;
        };
    };
    trailer: {
        youtube_id: string;
        url: string;
        embed_url: string;
    };
    approved: boolean;
    titles: {
        type: string;
        title: string;
    }[];
    title: string;
    title_english: string;
    title_japanese: string;
    title_synonyms: string[];
    type: string;
    source: string;
    episodes: number;
    status: string;
    airing: boolean;
    aired: {
        from: string;
        to: string;
        prop: {
            from: {
                year: number;
                month: number;
                day: number;
            };
            to: {
                year: number;
                month: number;
                day: number;
            };
        };
        string: string;
    };
    broadcast: {
        day: string;
        time: string;
        timezone: string;
        string: string;
    };
    producers: {
        mal_id: number;
        type: string;
        name: string;
        url: string;
    }[];
    licensors: {
        mal_id: number;
        type: string;
        name: string;
        url: string;
    }[];
    studios: {
        mal_id: number;
        type: string;
        name: string;
        url: string;
    }[];
    genres: {
        mal_id: number;
        type: string;
        name: string;
        url: string;
    }[];
    explicit_genres: {
        mal_id: number;
        type: string;
        name: string;
        url: string;
    }[];
    themes: {
        mal_id: number;
        type: string;
        name: string;
        url: string;
    }[];
    demographics: {
        mal_id: number;
        type: string;
        name: string;
        url: string;
    }[];
    background: string;
    premiered: string;
    related: {
        synopsis: {
            mal_id: number;
            type: string;
            name: string;
            url: string;
        }[];
        parent: {
            mal_id: number;
            type: string;
            name: string;
            url: string;
        }[];
        alternative: {
            mal_id: number;
            type: string;
            name: string;
            url: string;
        }[];
        side_note: {
            mal_id: number;
            type: string;
            name: string;
            url: string;
        }[];
        spin_off: {
            mal_id: number;
            type: string;
            name: string;
            url: string;
        }[];
        sequel: {
            mal_id: number;
            type: string;
            name: string;
            url: string;
        }[];
    };
    recommendations: {
        mal_id: number;
        type: string;
        name: string;
        url: string;
        image_url: string;
    }[];
    external: {
        name: string;
        url: string;
    }[];
    streaming: {
        name: string;
        url: string;
    }[];
}

export interface AnimeResponse {
    data: Anime[];
}