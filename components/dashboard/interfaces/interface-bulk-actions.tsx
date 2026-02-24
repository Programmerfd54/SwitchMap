"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Power, PowerOff, RefreshCw, Trash2, X } from "lucide-react";

interface InterfaceBulkActionsProps {
  selectedCount: number;
  onEnable: () => void;
  onDisable: () => void;
  onReset: () => void;
  onDelete: () => void;
  onCancel: () => void;
}

export function InterfaceBulkActions({
  selectedCount,
  onEnable,
  onDisable,
  onReset,
  onDelete,
  onCancel,
}: InterfaceBulkActionsProps) {
  const [showDisableDialog, setShowDisableDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showResetDialog, setShowResetDialog] = useState(false);

  if (selectedCount === 0) {
    return null;
  }

  const handleDisable = () => {
    setShowDisableDialog(false);
    onDisable();
  };

  const handleDelete = () => {
    setShowDeleteDialog(false);
    onDelete();
  };

  const handleReset = () => {
    setShowResetDialog(false);
    onReset();
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 p-4 rounded-lg border bg-muted/50"
      >
        <span className="text-sm font-medium">
          Выбрано: {selectedCount} {selectedCount === 1 ? "интерфейс" : "интерфейсов"}
        </span>
        <div className="flex-1" />

        {/* Enable */}
        <Button
          size="sm"
          variant="outline"
          onClick={onEnable}
          className="gap-2"
        >
          <Power className="h-3 w-3" />
          Включить
        </Button>

        {/* Disable */}
        <Button
          size="sm"
          variant="outline"
          onClick={() => setShowDisableDialog(true)}
          className="gap-2"
        >
          <PowerOff className="h-3 w-3" />
          Отключить
        </Button>

        {/* Reset */}
        <Button
          size="sm"
          variant="outline"
          onClick={() => setShowResetDialog(true)}
          className="gap-2"
        >
          <RefreshCw className="h-3 w-3" />
          Сбросить
        </Button>

        {/* Delete */}
        <Button
          size="sm"
          variant="outline"
          onClick={() => setShowDeleteDialog(true)}
          className="gap-2 text-red-600 hover:text-red-700"
        >
          <Trash2 className="h-3 w-3" />
          Удалить
        </Button>

        {/* Cancel */}
        <Button
          size="sm"
          variant="ghost"
          onClick={onCancel}
          className="gap-2"
        >
          <X className="h-3 w-3" />
          Отменить
        </Button>
      </motion.div>

      {/* Disable Confirmation */}
      <AlertDialog
        open={showDisableDialog}
        onOpenChange={setShowDisableDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Отключить интерфейсы?</AlertDialogTitle>
            <AlertDialogDescription>
              Вы уверены, что хотите отключить{" "}
              <strong>{selectedCount} {selectedCount === 1 ? "интерфейс" : "интерфейсов"}</strong>?
              Они перестанут передавать трафик.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Отмена</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDisable}
              className="bg-orange-600 hover:bg-orange-700"
            >
              Отключить все
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Confirmation */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-red-600">
              Удалить интерфейсы?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Вы уверены, что хотите удалить{" "}
              <strong>{selectedCount} {selectedCount === 1 ? "интерфейс" : "интерфейсов"}</strong> из
              мониторинга?
              <br />
              <br />
              <span className="text-red-600 font-semibold">
                ⚠️ Это действие необратимо!
              </span>
              <br />
              Вся история и статистика будут удалены безвозвратно.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Отмена</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Удалить все
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Reset Confirmation */}
      <AlertDialog open={showResetDialog} onOpenChange={setShowResetDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Сбросить счётчики?</AlertDialogTitle>
            <AlertDialogDescription>
              Вы уверены, что хотите сбросить счётчики у{" "}
              <strong>{selectedCount} {selectedCount === 1 ? "интерфейса" : "интерфейсов"}</strong>?
              Текущая статистика (пакеты, байты, ошибки) будет обнулена.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Отмена</AlertDialogCancel>
            <AlertDialogAction onClick={handleReset}>
              Сбросить все
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}