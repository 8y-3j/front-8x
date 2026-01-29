import React, { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { usePlaylists } from "@/contexts/PlaylistsContext";
import { apiService } from "@/services/api.service";
import PlaylistForm from "@/components/forms/PlaylistForm";
import ConfirmForm from "@/components/forms/ConfirmForm";
import ConfirmPinForm from "@/components/forms/ConfirmPinForm";
import Toast from "@/components/ui/toast";
import AlertDialog from "@/components/ui/alert-dialog";
import Modal from "@/components/ui/modal";
import {
  ConfirmPINMode,
  IPlaylist,
  IPlaylistInput,
  IToastContent,
  PlaylistType,
  ToastType,
} from "@/lib/types";

const defaultValue: IPlaylistInput = {
  name: "",
  url: "",
  host: "",
  username: "",
  password: "",
  is_protected: false,
  pin: "",
  cpin: "",
};

const defaultToastContent: IToastContent = {
  title: "",
  message: "",
  type: ToastType.success,
};

export const PlaylistTable = () => {
  const { playlists, updatePlaylists, getPlaylistById, deletePlaylistById } =
    usePlaylists();
  const [playlistModal, setPlaylistModal] = useState(false);
  const [playlistType, setPlaylistType] = useState<PlaylistType>(
    PlaylistType.URL
  );
  const [values, setValues] = useState<IPlaylistInput>(defaultValue);
  const [playlistId, setPlaylistId] = useState("");
  const [confirmPinModal, showConfirmPinModal] = useState(false);
  const [confirmPinMode, setConfirmPinMode] = useState(ConfirmPINMode.EDIT);
  const [confirmModal, showConfirmModal] = useState(false);
  const [showToast, setShowToast] = React.useState(false);
  const [toastContent, setToastContent] =
    useState<IToastContent>(defaultToastContent);

  const [showAlert, setShowAlert] = React.useState(false);

  const notification = {
    success: (title: string, message: string) => {
      setToastContent({ title, message, type: ToastType.success });
      setShowToast(true);
    },
    error: (title: string, message: string) => {
      setToastContent({ title, message, type: ToastType.error });
      setShowToast(true);
    },
  };

  const onClickAddPlaylist = () => {
    setPlaylistType(PlaylistType.URL);
    setPlaylistId("");
    setPlaylistModal(true);
  };

  const onClickAddXCPlaylist = () => {
    console.log("[onClickAddPlaylist] XC");
    setPlaylistType(PlaylistType.XC);
    setPlaylistId("");
    setPlaylistModal(true);
  };

  const startEditRow = useCallback(
    (id: string) => {
      setPlaylistId(id);
      const playlist = getPlaylistById(id);
      if (!playlist?.is_protected) {
        showPlaylistInfo(playlist, true);
      } else {
        // setPin("");
        setConfirmPinMode(ConfirmPINMode.EDIT);
        showConfirmPinModal(true);
      }
    },
    [getPlaylistById]
  );

  const showPlaylistInfo = useCallback(
    (val?: IPlaylist, directly = false) => {
      let playlist = val;
      if (!directly) {
        playlist = getPlaylistById(playlistId);
        if (!playlist) {
          alert("Not found the playlist!");
          return;
        }
        if (val) playlist = { ...playlist, ...val };
      }
      if (!playlist) return;

      setValues({ ...defaultValue, ...playlist });
      setPlaylistType(playlist.type);
      showConfirmPinModal(false);
      setPlaylistModal(true);
    },
    [playlistId]
  );

  const startDeleteRow = (id: string) => {
    setPlaylistId(id);
    const playlist = getPlaylistById(id);
    if (!playlist?.is_protected) {
      showConfirmModal(true);
    } else {
      setConfirmPinMode(ConfirmPINMode.DELETE);
      showConfirmPinModal(true);
    }
  };

  const handleOnConfirmDelete = useCallback(() => {
    const id = playlistId;
    if (!id) return;
    return apiService
      .deletePlaylistById(id)
      .then((res) => {
        if (!res.status) throw new Error(res.message);
        deletePlaylistById(id);
        showConfirmModal(false);
        notification.success("Delete Playlist", res.message);
      })
      .catch((err) => {
        notification.error("Delete Playlist", err.message);
      });
  }, [playlistId]);

  const handleOnCancelDelete = () => {
    setPlaylistId("");
    showConfirmModal(false);
  };

  const handleOnConfirmPin = useCallback(
    (pin: string) => {
      return apiService
        .confirmPlaylistPin(playlistId, pin)
        .then((res) => {
          if (!res.status) throw new Error(res.message);
          if (confirmPinMode === ConfirmPINMode.EDIT) {
            showPlaylistInfo(res.playlist);
          } else if (confirmPinMode === ConfirmPINMode.DELETE) {
            showConfirmPinModal(false);
            handleOnConfirmDelete();
          }
        })
        .catch((err) => {
          notification.error("Confirm Pin", err.message);
        });
    },
    [playlistId, confirmPinMode, handleOnConfirmDelete]
  );

  const handleOnSubmit = (values: IPlaylistInput) => {
    return apiService
      .mutatePlaylist(values, playlistType, playlistId)
      .then((res) => {
        updatePlaylists(res);
        // init & close modal
        setValues(defaultValue);
        setPlaylistId("");
        setPlaylistModal(false);
        notification.success("Playlist", "Operation success!");
      })
      .catch((err) => {
        notification.error("Playlist", "Operation failed!");
      });
  };

  useEffect(() => {
    if (!playlistModal) {
      setValues(defaultValue);
      setPlaylistId("");
    }
  }, [playlistModal]);

  return (
    <div className="w-full flex flex-col gap-2 md:gap-4">
      <div className="flex justify-start">
        <Button
          variant="default"
          className="mb-1 mr-1 px-3 py-2 uppercase"
          onClick={onClickAddPlaylist}
        >
          Add Playlist
        </Button>
        <Button
          variant="default"
          className="mb-1 mr-1 px-3 py-2 uppercase"
          onClick={onClickAddXCPlaylist}
        >
          Add XC Playlist
        </Button>
        {/* </AddPlaylistDlg> */}
      </div>
      <div className="">
        <table className="table w-full table-fixed bg-primary/95">
          <thead className="bg-primary">
            <tr>
              <th className="table-cell td-name">Name</th>
              <th className="table-cell td-fit">URL</th>
              <th className="table-cell td-action">Actions</th>
            </tr>
          </thead>
          <tbody>
            {playlists.length > 0 &&
              playlists.map((pl) => (
                <tr key={pl.id}>
                  <td className="table-cell td-name">
                    <span>{pl.name}</span>
                  </td>
                  <td className="table-cell td-fit">{pl.url}</td>
                  <td className="table-cell td-action">
                    <div className="flex flex-col justify-center gap-1">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => startEditRow(pl.id)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => startDeleteRow(pl.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            {playlists.length === 0 && (
              <tr>
                <td className="text-center py-2" colSpan={3}>
                  You don't have any playlists!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Modal
        title={playlistId ? "Update Playlist" : "Add Playlist"}
        open={playlistModal}
        onOpenChange={setPlaylistModal}
      >
        <PlaylistForm
          initValues={values}
          playlistType={playlistType}
          isUpdate={!!playlistId}
          onSubmit={handleOnSubmit}
        />
      </Modal>
      <Modal
        title="Confirm Pin"
        open={confirmPinModal}
        onOpenChange={showConfirmPinModal}
      >
        <ConfirmPinForm onSubmit={handleOnConfirmPin} />
      </Modal>
      <Modal
        title="Confirmation"
        open={confirmModal}
        onOpenChange={showConfirmModal}
      >
        <ConfirmForm
          text="Are you sure to delete this playlist?"
          onConfirm={handleOnConfirmDelete}
          onCancel={handleOnCancelDelete}
        />
      </Modal>

      <Toast
        open={showToast}
        title={toastContent.title}
        message={toastContent.message}
        type={toastContent.type}
        onClose={() => setShowToast(false)}
      />
      <AlertDialog
        open={showAlert}
        title="Success"
        message="Playlist added successfully"
        type="success"
        onClose={() => setShowAlert(false)}
      />
    </div>
  );
};
