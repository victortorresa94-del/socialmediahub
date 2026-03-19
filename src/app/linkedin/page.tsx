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
    caption: "Las 5 estrategias de marketing B2B que más ROI están generando en 2026. Hilo completo 👇",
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
    thumbnailColor: "from-gray-600 to-gray-700",
  },
  {
    id: 5,
    caption: "Behind the scenes: así producimos los contenidos de LinkedIn para más de 10 marcas B2B.",
    type: "Video",
    status: "draft",
    scheduledDate: "TBD",
    thumbnailColor: "from-violet-600 to-purple-700",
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
    thumbnailColor: "from-amber-500 to-orange-500",
  },
];

const typeColors: Record<PostType, string> = {
  Post: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Article: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  Document: "bg-sky-500/20 text-sky-300 border-sky-500/30",
  Poll: "bg-violet-500/20 text-violet-300 border-violet-500/30",
  Video: "bg-purple-500/20 text-purple-300 border-purple-500/30",
};

const statusColors: Record<PostStatus, string> = {
  scheduled: "bg-green-500/20 text-green-300 border-green-500/30",
  draft: "bg-gray-500/20 text-gray-300 border-gray-500/30",
  published: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  backlog: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
};

function PostCard({ post }: { post: Post }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-700 transition-colors group">
      {/* Thumbnail */}
      <div className={`h-36 bg-gradient-to-br ${post.thumbnailColor} relative flex items-center justify-center`}>
        <FileText className="w-10 h-10 text-white/30" />
        <div className="absolute top-3 right-3">
          <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${typeColors[post.type]}`}>
            {post.type}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-gray-200 text-sm leading-relaxed line-clamp-2 mb-3">
          {post.caption}
        </p>
        <div className="flex items-center justify-between gap-2">
          <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${statusColors[post.status]}`}>
            {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
          </span>
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            {post.status === "scheduled" ? (
              <Clock className="w-3 h-3" />
            ) : (
              <Calendar className="w-3 h-3" />
            )}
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
        <FileText className="w-12 h-12 text-gray-700 mx-auto mb-3" />
        <p className="text-gray-500 text-sm">No posts in this category yet.</p>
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
  const [newPost, setNewPost] = useState({
    caption: "",
    type: "",
    status: "",
    scheduledDate: "",
  });

  const getByStatus = (status: PostStatus) =>
    mockPosts.filter((p) => p.status === status);

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">LinkedIn Manager</h1>
          <p className="text-gray-400 mt-1">Manage and schedule your LinkedIn content.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 h-8 transition-colors">
            <Plus className="w-4 h-4" />
            Add Post
          </DialogTrigger>
          <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-white text-lg">New LinkedIn Post</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">Caption / Copy</label>
                <Textarea
                  placeholder="Write your LinkedIn copy here..."
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 resize-none min-h-[100px]"
                  value={newPost.caption}
                  onChange={(e) => setNewPost({ ...newPost, caption: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">Post Type</label>
                  <Select defaultValue="" onValueChange={(v) => { if (v) setNewPost({ ...newPost, type: v }); }}>
                    <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700">
                      <SelectItem value="Post" className="text-white hover:bg-gray-700">Post</SelectItem>
                      <SelectItem value="Article" className="text-white hover:bg-gray-700">Article</SelectItem>
                      <SelectItem value="Document" className="text-white hover:bg-gray-700">Document</SelectItem>
                      <SelectItem value="Poll" className="text-white hover:bg-gray-700">Poll</SelectItem>
                      <SelectItem value="Video" className="text-white hover:bg-gray-700">Video</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">Status</label>
                  <Select defaultValue="" onValueChange={(v) => { if (v) setNewPost({ ...newPost, status: v }); }}>
                    <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700">
                      <SelectItem value="scheduled" className="text-white hover:bg-gray-700">Scheduled</SelectItem>
                      <SelectItem value="draft" className="text-white hover:bg-gray-700">Draft</SelectItem>
                      <SelectItem value="backlog" className="text-white hover:bg-gray-700">Backlog</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">Scheduled Date</label>
                <Input
                  type="datetime-local"
                  className="bg-gray-800 border-gray-700 text-white [color-scheme:dark]"
                  value={newPost.scheduledDate}
                  onChange={(e) => setNewPost({ ...newPost, scheduledDate: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter className="gap-2">
              <Button
                variant="outline"
                className="border-gray-700 text-gray-300 hover:bg-gray-800"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => setOpen(false)}
              >
                Save Post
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
            <div key={status} className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-white">{count}</p>
              <p className="text-gray-400 text-sm capitalize mt-0.5">{status}</p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="scheduled" className="space-y-4">
        <TabsList className="bg-gray-900 border border-gray-800 p-1">
          <TabsTrigger value="scheduled" className="data-active:bg-gray-800 data-active:text-white text-gray-400">
            Scheduled ({getByStatus("scheduled").length})
          </TabsTrigger>
          <TabsTrigger value="draft" className="data-active:bg-gray-800 data-active:text-white text-gray-400">
            Drafts ({getByStatus("draft").length})
          </TabsTrigger>
          <TabsTrigger value="published" className="data-active:bg-gray-800 data-active:text-white text-gray-400">
            Published ({getByStatus("published").length})
          </TabsTrigger>
          <TabsTrigger value="backlog" className="data-active:bg-gray-800 data-active:text-white text-gray-400">
            Backlog ({getByStatus("backlog").length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="scheduled">
          <PostGrid posts={getByStatus("scheduled")} />
        </TabsContent>
        <TabsContent value="draft">
          <PostGrid posts={getByStatus("draft")} />
        </TabsContent>
        <TabsContent value="published">
          <PostGrid posts={getByStatus("published")} />
        </TabsContent>
        <TabsContent value="backlog">
          <PostGrid posts={getByStatus("backlog")} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
