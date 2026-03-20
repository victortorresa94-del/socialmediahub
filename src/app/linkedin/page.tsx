"use client";

import { useState } from "react";
import { Plus, Calendar, Clock, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type PostType = "Post" | "Article" | "Document" | "Poll" | "Video";
type PostStatus = "scheduled" | "draft" | "published" | "backlog";

interface Post {
  id: number;
  caption: string;
  type: PostType;
  status: PostStatus;
  scheduledDate: string;
  thumbnailColor: string;
}

const mockPosts: Post[] = [
  {
    id: 1,
    caption: "Las 5 estrategias de marketing B2B que más ROI están generando en 2026. Hilo completo",
    type: "Post",
    status: "scheduled",
    scheduledDate: "Mar 20, 2026 · 9:00 AM",
    thumbnailColor: "from-blue-600 to-blue-800",
  },
  {
    id: 2,
    caption: "Cómo construimos una estrategia de contenidos que triplicó el alcance orgánico de nuestros clientes en 90 días.",
    type: "Article",
    status: "scheduled",
    scheduledDate: "Mar 22, 2026 · 11:00 AM",
    thumbnailColor: "from-indigo-500 to-blue-700",
  },
  {
    id: 3,
    caption: "Guía completa: Métricas de LinkedIn que importan en 2026 — descárgala gratis.",
    type: "Document",
    status: "scheduled",
    scheduledDate: "Mar 25, 2026 · 10:00 AM",
    thumbnailColor: "from-sky-500 to-blue-600",
  },
  {
    id: 4,
    caption: "¿Cuál es la mayor barrera para la transformación digital en tu empresa? (Draft — falta validar datos)",
    type: "Poll",
    status: "draft",
    scheduledDate: "TBD",
    thumbnailColor: "from-gray-400 to-gray-500",
  },
  {
    id: 5,
    caption: "Behind the scenes: así producimos los contenidos de LinkedIn para más de 10 marcas B2B.",
    type: "Video",
    status: "draft",
    scheduledDate: "TBD",
    thumbnailColor: "from-violet-500 to-purple-600",
  },
  {
    id: 6,
    caption: "El error más común en LinkedIn Ads que está quemando tu presupuesto — y cómo evitarlo.",
    type: "Article",
    status: "published",
    scheduledDate: "Mar 14, 2026",
    thumbnailColor: "from-blue-500 to-indigo-600",
  },
  {
    id: 7,
    caption: "Caso de éxito: cómo ayudamos a una empresa SaaS a generar 40 leads cualificados en un mes desde LinkedIn.",
    type: "Post",
    status: "published",
    scheduledDate: "Mar 10, 2026",
    thumbnailColor: "from-emerald-500 to-teal-600",
  },
  {
    id: 8,
    caption: "Serie de posts sobre liderazgo empresarial — pendiente de aprobación del cliente.",
    type: "Post",
    status: "backlog",
    scheduledDate: "TBD",
    thumbnailColor: "from-amber-400 to-orange-500",
  },
];

const typeColors: Record<PostType, string> = {
  Post: "bg-blue-50 text-blue-700 border border-blue-200",
  Article: "bg-indigo-50 text-indigo-700 border border-indigo-200",
  Document: "bg-sky-50 text-sky-700 border border-sky-200",
  Poll: "bg-violet-50 text-violet-700 border border-violet-200",
  Video: "bg-purple-50 text-purple-700 border border-purple-200",
};

const statusColors: Record<PostStatus, string> = {
  scheduled: "bg-green-50 text-green-700 border border-green-200",
  draft: "bg-gray-100 text-gray-600 border border-gray-200",
  published: "bg-blue-50 text-blue-700 border border-blue-200",
  backlog: "bg-amber-50 text-amber-700 border border-amber-200",
};

function PostCard({ post }: { post: Post }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-sm transition-shadow">
      <div className={`h-32 bg-gradient-to-br ${post.thumbnailColor} relative flex items-center justify-center`}>
        <FileText className="w-10 h-10 text-white/30" />
        <div className="absolute top-2.5 right-2.5">
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[post.type]}`}>
            {post.type}
          </span>
        </div>
      </div>
      <div className="p-4">
        <p className="text-gray-700 text-sm leading-relaxed line-clamp-2 mb-3" style={{ fontFamily: "Arial, sans-serif" }}>
          {post.caption}
        </p>
        <div className="flex items-center justify-between gap-2">
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[post.status]}`}>
            {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
          </span>
          <div className="flex items-center gap-1.5 text-gray-400 text-xs">
            {post.status === "scheduled" ? <Clock className="w-3 h-3" /> : <Calendar className="w-3 h-3" />}
            <span>{post.scheduledDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PostGrid({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-16">
        <FileText className="w-10 h-10 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-400 text-sm">No posts in this category yet.</p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export default function LinkedInPage() {
  const [open, setOpen] = useState(false);
  const [newPost, setNewPost] = useState({ caption: "", type: "", status: "", scheduledDate: "" });

  const getByStatus = (status: PostStatus) => mockPosts.filter((p) => p.status === status);

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Arial, sans-serif" }}>LinkedIn Manager</h1>
          <p className="text-gray-500 mt-1 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>Gestiona y programa tu contenido de LinkedIn.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md text-white text-sm font-medium px-4 h-9 transition-colors" style={{ backgroundColor: "#1E3A8A", fontFamily: "Arial, sans-serif" }}>
            <Plus className="w-4 h-4" />
            Nuevo Post
          </DialogTrigger>
          <DialogContent className="bg-white border-gray-200 max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-gray-900 text-lg" style={{ fontFamily: "Arial, sans-serif" }}>Nuevo post de LinkedIn</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div>
                <label className="text-gray-600 text-sm mb-1.5 block" style={{ fontFamily: "Arial, sans-serif" }}>Caption / Copy</label>
                <Textarea
                  placeholder="Escribe el copy de tu post aquí..."
                  className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 resize-none min-h-[100px]"
                  value={newPost.caption}
                  onChange={(e) => setNewPost({ ...newPost, caption: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-600 text-sm mb-1.5 block" style={{ fontFamily: "Arial, sans-serif" }}>Tipo</label>
                  <Select defaultValue="" onValueChange={(v) => { if (v) setNewPost({ ...newPost, type: v }); }}>
                    <SelectTrigger className="bg-gray-50 border-gray-200 text-gray-900">
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-gray-200">
                      {["Post", "Article", "Document", "Poll", "Video"].map((t) => (
                        <SelectItem key={t} value={t} className="text-gray-800">{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-gray-600 text-sm mb-1.5 block" style={{ fontFamily: "Arial, sans-serif" }}>Estado</label>
                  <Select defaultValue="" onValueChange={(v) => { if (v) setNewPost({ ...newPost, status: v }); }}>
                    <SelectTrigger className="bg-gray-50 border-gray-200 text-gray-900">
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-gray-200">
                      {["scheduled", "draft", "backlog"].map((s) => (
                        <SelectItem key={s} value={s} className="text-gray-800 capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="text-gray-600 text-sm mb-1.5 block" style={{ fontFamily: "Arial, sans-serif" }}>Fecha programada</label>
                <Input
                  type="datetime-local"
                  className="bg-gray-50 border-gray-200 text-gray-900"
                  value={newPost.scheduledDate}
                  onChange={(e) => setNewPost({ ...newPost, scheduledDate: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter className="gap-2">
              <Button variant="outline" className="border-gray-200 text-gray-600" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button className="text-white" style={{ backgroundColor: "#1E3A8A" }} onClick={() => setOpen(false)}>
                Guardar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-4">
        {(["scheduled", "draft", "published", "backlog"] as PostStatus[]).map((status) => {
          const count = getByStatus(status).length;
          return (
            <div key={status} className="bg-white border border-gray-200 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Arial, sans-serif" }}>{count}</p>
              <p className="text-gray-400 text-sm capitalize mt-0.5" style={{ fontFamily: "Arial, sans-serif" }}>{status}</p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="scheduled" className="space-y-4">
        <TabsList className="bg-gray-100 border border-gray-200 p-1">
          {(["scheduled", "draft", "published", "backlog"] as PostStatus[]).map((s) => (
            <TabsTrigger key={s} value={s} className="text-gray-500 data-[state=active]:bg-white data-[state=active]:text-gray-900 capitalize text-sm" style={{ fontFamily: "Arial, sans-serif" }}>
              {s.charAt(0).toUpperCase() + s.slice(1)} ({getByStatus(s).length})
            </TabsTrigger>
          ))}
        </TabsList>
        {(["scheduled", "draft", "published", "backlog"] as PostStatus[]).map((s) => (
          <TabsContent key={s} value={s}>
            <PostGrid posts={getByStatus(s)} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
