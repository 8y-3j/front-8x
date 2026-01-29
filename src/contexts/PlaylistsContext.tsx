"use client";
import {
  createContext,
  useState,
  useContext,
  ReactNode,
  useCallback,
} from "react";
import { IPlaylist } from "@/lib/types";

const playlistsDefaultValue: IPlaylist[] = [];

export interface IPlaylistsContext {
  playlists: IPlaylist[];
  setPlaylists: (val: IPlaylist[]) => void;
  updatePlaylists: (val: IPlaylist) => void;
  initPlaylists: () => void;
  getPlaylistById: (id: string) => IPlaylist | undefined;
  deletePlaylistById: (id: string) => void;
}

export const PlaylistsDefaultValue: IPlaylistsContext = {
  playlists: [],
  setPlaylists: () => {},
  updatePlaylists: () => {},
  initPlaylists: () => {},
  getPlaylistById: (id: string) => undefined,
  deletePlaylistById: (id: string) => {},
};

export const PlaylistsContext = createContext<IPlaylistsContext>(
  PlaylistsDefaultValue
);

export function usePlaylists() {
  return useContext(PlaylistsContext);
}

type Props = {
  children: ReactNode;
};

export function PlaylistsProvider({ children }: Props) {
  const [playlists, setPlaylists] = useState<IPlaylist[]>(
    playlistsDefaultValue
  );

  const updatePlaylists = useCallback(
    (pl: IPlaylist) => {
      const isUpdate = playlists.map((it) => it.id).includes(pl.id);
      if (isUpdate)
        setPlaylists(playlists.map((it) => (it.id === pl.id ? pl : it)));
      else setPlaylists([...playlists, pl]);
    },
    [playlists, setPlaylists]
  );
  const initPlaylists = () => {
    setPlaylists(playlistsDefaultValue);
  };
  const getPlaylistById = (id: string) => playlists.find((it) => it.id === id);
  const deletePlaylistById = (id: string) =>
    setPlaylists(playlists.filter((it) => it.id !== id));

  return (
    <PlaylistsContext.Provider
      value={{
        playlists,
        setPlaylists,
        updatePlaylists,
        initPlaylists,
        getPlaylistById,
        deletePlaylistById,
      }}
    >
      {children}
    </PlaylistsContext.Provider>
  );
}
