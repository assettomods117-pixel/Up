import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import {
  Home,
  Plus,
  Trash2,
  Edit2,
  Gift,
  Users,
  BarChart3,
  Settings,
  Loader2,
  ArrowLeft,
  Lock,
  LogOut,
} from "lucide-react";
import { Link } from "wouter";
import type { Code, Spin } from "@shared/schema";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const RARITY_OPTIONS = [
  { value: "common", label: "Comum", color: "bg-slate-500/20 text-slate-300" },
  { value: "rare", label: "Raro", color: "bg-blue-500/20 text-blue-300" },
  { value: "epic", label: "Épico", color: "bg-purple-500/20 text-purple-300" },
  { value: "legendary", label: "Lendário", color: "bg-amber-500/20 text-amber-300" },
];

interface AdminLoginProps {
  onLogin: (password: string) => void;
  isLoading: boolean;
  error: string;
}

function AdminLogin({ onLogin, isLoading, error }: AdminLoginProps) {
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim()) {
      onLogin(password);
    } else {
      setLocalError("Digite a senha");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Área Administrativa</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                placeholder="Digite a senha de admin"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setLocalError("");
                }}
                data-testid="input-admin-password"
              />
              {(localError || error) && (
                <p className="text-sm text-destructive">{localError || error}</p>
              )}
            </div>
            <Button 
              type="submit" 
              className="w-full" 
              disabled={isLoading}
              data-testid="button-admin-login"
            >
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Entrar
            </Button>
            <Link href="/">
              <Button variant="ghost" className="w-full" data-testid="button-back-home">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar para o início
              </Button>
            </Link>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [authError, setAuthError] = useState("");
  const [isAddCodeOpen, setIsAddCodeOpen] = useState(false);
  const [editingCode, setEditingCode] = useState<Code | null>(null);
  const [newCode, setNewCode] = useState({
    code: "",
    name: "",
    description: "",
    rarity: "common",
  });
  const { toast } = useToast();

  // Check authentication status on mount
  const { data: authStatus, isLoading: authCheckLoading } = useQuery<{ authenticated: boolean }>({
    queryKey: ["/api/admin/check"],
    retry: false,
  });

  useEffect(() => {
    if (authStatus !== undefined) {
      setIsAuthenticated(authStatus.authenticated);
    }
  }, [authStatus]);

  const { data: codes = [], isLoading: codesLoading, refetch: refetchCodes } = useQuery<Code[]>({
    queryKey: ["/api/codes"],
    enabled: isAuthenticated === true,
  });

  const { data: stats, refetch: refetchStats } = useQuery<{
    totalCodes: number;
    activeCodes: number;
    totalSpins: number;
    spinsToday: number;
  }>({
    queryKey: ["/api/admin/stats"],
    enabled: isAuthenticated === true,
  });

  const { data: recentSpins = [] } = useQuery<Spin[]>({
    queryKey: ["/api/admin/recent-spins"],
    enabled: isAuthenticated === true,
  });

  const loginMutation = useMutation({
    mutationFn: async (password: string) => {
      const response = await apiRequest("POST", "/api/admin/login", { password });
      if (!response.ok) {
        throw new Error("Senha incorreta");
      }
      return response.json();
    },
    onSuccess: () => {
      setIsAuthenticated(true);
      setAuthError("");
      queryClient.invalidateQueries({ queryKey: ["/api/admin/check"] });
    },
    onError: () => {
      setAuthError("Senha incorreta");
      toast({
        title: "Erro",
        description: "Senha incorreta",
        variant: "destructive",
      });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/admin/logout");
    },
    onSuccess: () => {
      setIsAuthenticated(false);
      queryClient.invalidateQueries({ queryKey: ["/api/admin/check"] });
    },
  });

  const createCode = useMutation({
    mutationFn: async (code: typeof newCode) => {
      const response = await apiRequest("POST", "/api/codes", {
        code: code.code,
        name: code.name,
        description: code.description || null,
        rarity: code.rarity,
        isActive: true,
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Falha ao criar código");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/codes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      setIsAddCodeOpen(false);
      setNewCode({ code: "", name: "", description: "", rarity: "common" });
      toast({
        title: "Sucesso",
        description: "Código criado com sucesso!",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message || "Não foi possível criar o código",
        variant: "destructive",
      });
    },
  });

  const updateCode = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: { code?: string; name?: string; description?: string | null; rarity?: string; isActive?: boolean } }) => {
      const response = await apiRequest("PATCH", `/api/codes/${id}`, data);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Falha ao atualizar código");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/codes"] });
      setEditingCode(null);
      toast({
        title: "Sucesso",
        description: "Código atualizado!",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message || "Não foi possível atualizar o código",
        variant: "destructive",
      });
    },
  });

  const deleteCode = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("DELETE", `/api/codes/${id}`);
      if (!response.ok && response.status !== 204) {
        throw new Error("Falha ao deletar código");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/codes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({
        title: "Sucesso",
        description: "Código deletado!",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Não foi possível deletar o código",
        variant: "destructive",
      });
    },
  });

  const toggleCodeActive = useMutation({
    mutationFn: async ({ id, isActive }: { id: string; isActive: boolean }) => {
      const response = await apiRequest("PATCH", `/api/codes/${id}`, { isActive });
      if (!response.ok) {
        throw new Error("Falha ao atualizar código");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/codes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Não foi possível atualizar o status",
        variant: "destructive",
      });
    },
  });

  // Show loading state while checking auth
  if (authCheckLoading || isAuthenticated === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <AdminLogin 
        onLogin={(pwd) => loginMutation.mutate(pwd)} 
        isLoading={loginMutation.isPending}
        error={authError}
      />
    );
  }

  const getRarityBadge = (rarity: string) => {
    const option = RARITY_OPTIONS.find((o) => o.value === rarity);
    return option ? option.color : "";
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-home">
                <Home className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="font-bold text-lg">Painel Admin</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => logoutMutation.mutate()}
              data-testid="button-logout"
            >
              <LogOut className="w-5 h-5" />
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card data-testid="card-stat-total">
            <CardHeader className="flex flex-row items-center justify-between gap-1 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total de Códigos
              </CardTitle>
              <Gift className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalCodes ?? 0}</div>
            </CardContent>
          </Card>

          <Card data-testid="card-stat-active">
            <CardHeader className="flex flex-row items-center justify-between gap-1 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Códigos Ativos
              </CardTitle>
              <BarChart3 className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                {stats?.activeCodes ?? 0}
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-stat-spins">
            <CardHeader className="flex flex-row items-center justify-between gap-1 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total de Giros
              </CardTitle>
              <Settings className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalSpins ?? 0}</div>
            </CardContent>
          </Card>

          <Card data-testid="card-stat-today">
            <CardHeader className="flex flex-row items-center justify-between gap-1 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Giros Hoje
              </CardTitle>
              <Users className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.spinsToday ?? 0}</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4 flex-wrap">
                <CardTitle>Gerenciar Códigos</CardTitle>
                <Dialog open={isAddCodeOpen} onOpenChange={setIsAddCodeOpen}>
                  <DialogTrigger asChild>
                    <Button data-testid="button-add-code">
                      <Plus className="w-4 h-4 mr-2" />
                      Novo Código
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Adicionar Novo Código</DialogTitle>
                      <DialogDescription>
                        Crie um novo código para a roleta
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="code">Código</Label>
                        <Input
                          id="code"
                          placeholder="Ex: ALPHA2024"
                          value={newCode.code}
                          onChange={(e) =>
                            setNewCode({ ...newCode, code: e.target.value })
                          }
                          data-testid="input-new-code"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="name">Nome</Label>
                        <Input
                          id="name"
                          placeholder="Ex: Kit Diamante"
                          value={newCode.name}
                          onChange={(e) =>
                            setNewCode({ ...newCode, name: e.target.value })
                          }
                          data-testid="input-new-name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description">Descrição (opcional)</Label>
                        <Input
                          id="description"
                          placeholder="Ex: Contém armadura e espada de diamante"
                          value={newCode.description}
                          onChange={(e) =>
                            setNewCode({ ...newCode, description: e.target.value })
                          }
                          data-testid="input-new-description"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Raridade</Label>
                        <Select
                          value={newCode.rarity}
                          onValueChange={(value) =>
                            setNewCode({ ...newCode, rarity: value })
                          }
                        >
                          <SelectTrigger data-testid="select-rarity">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {RARITY_OPTIONS.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        variant="outline"
                        onClick={() => setIsAddCodeOpen(false)}
                      >
                        Cancelar
                      </Button>
                      <Button
                        onClick={() => createCode.mutate(newCode)}
                        disabled={!newCode.code || !newCode.name || createCode.isPending}
                        data-testid="button-save-code"
                      >
                        {createCode.isPending && (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        )}
                        Salvar
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                {codesLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                  </div>
                ) : codes.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Gift className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Nenhum código cadastrado</p>
                    <p className="text-sm">Clique em "Novo Código" para começar</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Código</TableHead>
                          <TableHead>Nome</TableHead>
                          <TableHead>Raridade</TableHead>
                          <TableHead>Ativo</TableHead>
                          <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {codes.map((code) => (
                          <TableRow key={code.id} data-testid={`row-code-${code.id}`}>
                            <TableCell className="font-mono font-bold">
                              {code.code}
                            </TableCell>
                            <TableCell>{code.name}</TableCell>
                            <TableCell>
                              <Badge className={getRarityBadge(code.rarity)}>
                                {RARITY_OPTIONS.find((o) => o.value === code.rarity)?.label}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Switch
                                checked={code.isActive}
                                onCheckedChange={(checked) =>
                                  toggleCodeActive.mutate({ id: code.id, isActive: checked })
                                }
                                data-testid={`switch-active-${code.id}`}
                              />
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => setEditingCode(code)}
                                  data-testid={`button-edit-${code.id}`}
                                >
                                  <Edit2 className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => {
                                    if (confirm("Tem certeza que deseja deletar este código?")) {
                                      deleteCode.mutate(code.id);
                                    }
                                  }}
                                  data-testid={`button-delete-${code.id}`}
                                >
                                  <Trash2 className="w-4 h-4 text-destructive" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Giros Recentes</CardTitle>
              </CardHeader>
              <CardContent>
                {recentSpins.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    Nenhum giro registrado
                  </p>
                ) : (
                  <div className="space-y-3">
                    {recentSpins.slice(0, 10).map((spin) => (
                      <div
                        key={spin.id}
                        className="flex items-center justify-between p-2 rounded-lg bg-muted/50"
                        data-testid={`recent-spin-${spin.id}`}
                      >
                        <div>
                          <p className="font-medium text-sm">{spin.codeName}</p>
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(spin.spunAt), "dd/MM HH:mm", { locale: ptBR })}
                          </p>
                        </div>
                        <Badge className={getRarityBadge(spin.rarity)} variant="secondary">
                          {RARITY_OPTIONS.find((o) => o.value === spin.rarity)?.label}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Dialog open={!!editingCode} onOpenChange={() => setEditingCode(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Código</DialogTitle>
          </DialogHeader>
          {editingCode && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Código</Label>
                <Input
                  value={editingCode.code}
                  onChange={(e) =>
                    setEditingCode({ ...editingCode, code: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Nome</Label>
                <Input
                  value={editingCode.name}
                  onChange={(e) =>
                    setEditingCode({ ...editingCode, name: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Descrição</Label>
                <Input
                  value={editingCode.description || ""}
                  onChange={(e) =>
                    setEditingCode({ ...editingCode, description: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Raridade</Label>
                <Select
                  value={editingCode.rarity}
                  onValueChange={(value) =>
                    setEditingCode({ ...editingCode, rarity: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {RARITY_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingCode(null)}>
              Cancelar
            </Button>
            <Button
              onClick={() => {
                if (editingCode) {
                  updateCode.mutate({
                    id: editingCode.id,
                    data: {
                      code: editingCode.code,
                      name: editingCode.name,
                      description: editingCode.description || null,
                      rarity: editingCode.rarity,
                    },
                  });
                }
              }}
              disabled={updateCode.isPending}
            >
              {updateCode.isPending && (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              )}
              Salvar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
