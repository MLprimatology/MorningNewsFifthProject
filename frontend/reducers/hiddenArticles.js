import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    value: [],
};

export const hiddenArticlesSlice = createSlice({
    name: 'hiddenArticles',
    initialState,
    reducers: {
        addHideArticle: (state, action) => {
            state.value.push(action.payload);
        },
        removeAllHiddenArtciles: (state) => {
            state.value = [];
        }

    },
});

export const { addHideArticle ,removeAllHiddenArtciles} = hiddenArticlesSlice.actions;
export default hiddenArticlesSlice.reducer;
