"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export interface VLAN {
  id: string;
  number: number;
  name: string;
  description?: string;
  deviceCount?: number;
  portCount?: number;
}

interface VLANDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vlan?: VLAN | null;
  onSuccess: () => void;
}

export function VLANDialog({ open, onOpenChange, vlan, onSuccess }: VLANDialogProps) {
  const [number, setNumber] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditMode = !!vlan;

  // Reset form when dialog opens/closes
  useEffect(() => {
    if (open) {
      if (vlan) {
        setNumber(vlan.number.toString());
        setName(vlan.name);
        setDescription(vlan.description || "");
      } else {
        setNumber("");
        setName("");
        setDescription("");
      }
    }
  }, [open, vlan]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!number || !name) {
      toast.error("Ошибка валидации", {
        description: "VLAN ID и название обязательны",
      });
      return;
    }

    const vlanNumber = parseInt(number);
    if (isNaN(vlanNumber) || vlanNumber < 1 || vlanNumber > 4094) {
      toast.error("Неверный VLAN ID", {
        description: "VLAN ID должен быть от 1 до 4094",
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (isEditMode) {
      toast.success("VLAN обновлен", {
        description: `VLAN ${vlanNumber} - ${name}`,
      });
    } else {
      toast.success("VLAN создан", {
        description: `VLAN ${vlanNumber} - ${name}`,
      });
    }

    setIsSubmitting(false);
    onOpenChange(false);
    onSuccess();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {isEditMode ? "Редактировать VLAN" : "Создать VLAN"}
            </DialogTitle>
            <DialogDescription>
              {isEditMode
                ? "Измените параметры существующего VLAN"
                : "Создайте новый VLAN для сети"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* VLAN Number */}
            <div className="space-y-2">
              <Label htmlFor="number">
                VLAN ID <span className="text-red-500">*</span>
              </Label>
              <Input
                id="number"
                type="number"
                placeholder="1-4094"
                min="1"
                max="4094"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                disabled={isEditMode}
                required
              />
              <p className="text-xs text-muted-foreground">
                VLAN ID от 1 до 4094 (1 и 1002-1005 зарезервированы)
              </p>
            </div>

            {/* VLAN Name */}
            <div className="space-y-2">
              <Label htmlFor="name">
                Название <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Management"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Описание</Label>
              <Textarea
                id="description"
                placeholder="Описание назначения VLAN..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Отмена
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? "Сохранение..."
                : isEditMode
                ? "Сохранить"
                : "Создать"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}