import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { useDispatch, useSelector } from "react-redux";

//SLICE
interface Post {
  id: number;
  title: string;
}

const readSlice = createSlice({
  name: "read",
  initialState: [] as number[],
  reducers: {
    toggleRead(state, action: PayloadAction<number>) {
      return state.includes(action.payload)
        ? state.filter((id) => id !== action.payload)
        : [...state, action.payload];
    },
  },
});

export const { toggleRead } = readSlice.actions;

//QUERY
export const postsApi = createApi({
  reducerPath: "postsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com",
  }),
  tagTypes: ["Post"],
  endpoints: (builder) => ({
    getPosts: builder.query<Post[], void>({
      query: () => "/posts",
      providesTags: [{ type: "Post", id: "LIST" }],
    }),
    deletePost: builder.mutation<void, number>({
      query: (id) => ({ url: `/posts/${id}`, method: "DELETE" }),
      invalidatesTags: [{ type: "Post", id: "LIST" }],
    }),
  }),
});

export const { useGetPostsQuery, useDeletePostMutation } = postsApi as any;

//STORE
export const store = configureStore({
  reducer: {
    read: readSlice.reducer,
    [postsApi.reducerPath]: postsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(postsApi.middleware),
});

type RootState = ReturnType<typeof store.getState>;

//COMPONENT
export function PostList() {
  const dispatch = useDispatch();

  // TODO : récupérer les posts et l'état de chargement

  // TODO : récupérer la mutation pour supprimer un post

  // TODO : récupérer les ids des posts lus depuis le store

  if (isLoading) return <p>Chargement...</p>;

  return (
    <ul>
      {posts?.map((post) => (
        <li key={post.id}>
          {post.title}
          {/* TODO : afficher "Lu" ou "Non lu" selon l'état local, au clic toggleRead */}
          {/* TODO : ajouter la fonction delete en appelant la mutation pour supprimer le post */}
          <button onClick={() => {}}>Supprimer</button>
        </li>
      ))}
    </ul>
  );
}
