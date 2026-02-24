"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Switch,
} from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings, Bell, Eye, Shield, Network } from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    refreshInterval: "30",
    theme: "auto",
    notifications: true,
    emailAlerts: false,
    autoDiscovery: true,
    snmpVersion: "2c",
    snmpCommunity: "public",
  });

  const handleSave = () => {
    toast.success("Настройки сохранены");
  };

  const handleReset = () => {
    toast.info("Настройки восстановлены по умолчанию");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Настройки</h1>
          <p className="text-muted-foreground">
            Управление параметрами приложения
          </p>
        </div>
        <Settings className="h-8 w-8 text-muted-foreground" />
      </div>

      {/* Settings Tabs */}
      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="grid w-full max-w-md grid-cols-4">
          <TabsTrigger value="general">Основное</TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="h-4 w-4" />
          </TabsTrigger>
          <TabsTrigger value="snmp">SNMP</TabsTrigger>
          <TabsTrigger value="security">
            <Shield className="h-4 w-4" />
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Основные параметры</CardTitle>
              <CardDescription>
                Общие настройки приложения
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="refresh">Интервал обновления данных (сек)</Label>
                <Input
                  id="refresh"
                  type="number"
                  value={settings.refreshInterval}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      refreshInterval: e.target.value,
                    })
                  }
                  min="10"
                  max="300"
                />
                <p className="text-xs text-muted-foreground">
                  Как часто обновлять данные с сервера (10-300 сек)
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="theme">Тема оформления</Label>
                <Select value={settings.theme} onValueChange={(value) =>
                  setSettings({ ...settings, theme: value })
                }>
                  <SelectTrigger id="theme">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Светлая</SelectItem>
                    <SelectItem value="dark">Темная</SelectItem>
                    <SelectItem value="auto">Авто</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Автоматическое обнаружение устройств</Label>
                  <p className="text-sm text-muted-foreground">
                    Периодически сканировать сеть на новые устройства
                  </p>
                </div>
                <Switch
                  checked={settings.autoDiscovery}
                  onCheckedChange={(checked) =>
                    setSettings({ ...settings, autoDiscovery: checked })
                  }
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={handleSave}>Сохранить</Button>
                <Button variant="outline" onClick={handleReset}>
                  По умолчанию
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Уведомления</CardTitle>
              <CardDescription>
                Управление оповещениями системы
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Уведомления в браузере</Label>
                  <p className="text-sm text-muted-foreground">
                    Показывать всплывающие уведомления о событиях
                  </p>
                </div>
                <Switch
                  checked={settings.notifications}
                  onCheckedChange={(checked) =>
                    setSettings({ ...settings, notifications: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Email оповещения</Label>
                  <p className="text-sm text-muted-foreground">
                    Отправлять письма при критических ошибках
                  </p>
                </div>
                <Switch
                  checked={settings.emailAlerts}
                  onCheckedChange={(checked) =>
                    setSettings({ ...settings, emailAlerts: checked })
                  }
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={handleSave}>Сохранить</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* SNMP Settings */}
        <TabsContent value="snmp" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>SNMP конфигурация</CardTitle>
              <CardDescription>
                Параметры для SNMP мониторинга устройств
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="snmp-version">SNMP версия</Label>
                <Select
                  value={settings.snmpVersion}
                  onValueChange={(value) =>
                    setSettings({ ...settings, snmpVersion: value })
                  }
                >
                  <SelectTrigger id="snmp-version">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">SNMP v1</SelectItem>
                    <SelectItem value="2c">SNMP v2c</SelectItem>
                    <SelectItem value="3">SNMP v3</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="community">Community String</Label>
                <Input
                  id="community"
                  type="password"
                  value={settings.snmpCommunity}
                  onChange={(e) =>
                    setSettings({ ...settings, snmpCommunity: e.target.value })
                  }
                />
                <p className="text-xs text-muted-foreground">
                  Строка доступа SNMP для читаемых параметров
                </p>
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={handleSave}>Сохранить</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Безопасность</CardTitle>
              <CardDescription>
                Параметры безопасности и доступа
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-900/20">
                <h3 className="font-medium mb-2">⚠️ Безопасность API</h3>
                <p className="text-sm text-amber-900 dark:text-amber-100">
                  API ключ генерируется автоматически. Обновляйте его регулярно в целях безопасности.
                </p>
              </div>

              <Button variant="destructive" className="mt-4">
                Сгенерировать новый API ключ
              </Button>

              <div className="flex items-center justify-between pt-4">
                <div className="space-y-0.5">
                  <Label>Требовать 2FA при входе</Label>
                  <p className="text-sm text-muted-foreground">
                    Двухфакторная аутентификация
                  </p>
                </div>
                <Switch disabled />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
