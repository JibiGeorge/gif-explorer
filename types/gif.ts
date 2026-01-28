export interface Gif {
    id: string;
    title: string;
    images: {
        fixed_width: {
            url: string;
        };
        original: {
            url: string;
        };
    };
}

export const gifsData = [
    {
        id: 'IqojY0rgVWfOE',
        title: 'cute babies GIF',
        images: {
            fixed_width: {
                url: "https://media3.giphy.com/media/IqojY0rgVWfOE/200w.gif?cid=68e13f2asumcaed0fy7ee7bz1mwbux61b1wj1mgaukp82hkl&ep=v1_gifs_search&rid=200w.gif&ct=g"
            },
            original: {
                url: "https://media3.giphy.com/media/IqojY0rgVWfOE/giphy.gif?cid=68e13f2asumcaed0fy7ee7bz1mwbux61b1wj1mgaukp82hkl&ep=v1_gifs_search&rid=giphy.gif&ct=g"
            }
        }
    },
    {
        id: '4xpB3eE00FfBm',
        title: 'Baby Success GIF',
        images: {
            fixed_width: {
                url: "https://media0.giphy.com/media/4xpB3eE00FfBm/giphy.gif?cid=68e13f2asumcaed0fy7ee7bz1mwbux61b1wj1mgaukp82hkl&ep=v1_gifs_search&rid=giphy.gif&ct=g"
            },
            original: {
                url: "https://media0.giphy.com/media/4xpB3eE00FfBm/200w.gif?cid=68e13f2asumcaed0fy7ee7bz1mwbux61b1wj1mgaukp82hkl&ep=v1_gifs_search&rid=200w.gif&ct=g"
            }
        }
    }
]