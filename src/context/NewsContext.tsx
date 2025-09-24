import { useReducer, createContext } from "react";

export interface Article {
  id: string;
  title: string;
  description: string;
  url: string;
  source: string;
}

interface ArticleState {
  favourites: Article[];
}

type ArticleAction =
  | { type: "ADD_FAV", payload: Article }
  | { type: "REMOVE_FAV", payload: string };

function articleReducer(
  state: ArticleState,
  action: ArticleAction
): ArticleState {
  switch (action.type) {
    case "ADD_FAV":
      return {
        ...state,
        favourites: [...state.favourites, action.payload],
      };

    case "REMOVE_FAV":
      return {
        ...state,
        favourites: [
          ...state.favourites.filter((a) => a.id !== action.payload),
        ],
      };

    default:
      return state;
  }
}

const initialValue: ArticleState = {favourites: []}

export const NewsContext = createContext<{
  state: ArticleState;
  dispatch: React.Dispatch<ArticleAction>
} | undefined>(undefined)

export default function NewsProvider({children}: {children: ReactNode}) {
  
  const [state, dispatch] = useReducer(articleReducer, initialValue)

  return (
    <NewsContext.Provider value={{state, dispatch}} >
      {children}
    </NewsContext.Provider>
  );
}
