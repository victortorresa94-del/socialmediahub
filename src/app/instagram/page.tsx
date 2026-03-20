"use client";

import { useState } from "react";
import { Plus, Calendar, Clock, ImageIcon } from "lucide-react";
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

type PostType = "Reel" | "Carousel" | "Story" | "Post";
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
    caption: "Unlock the secret to viral content strategy in 2025. Consistency beats perfection every time.",
    type: "Reel",
    status: "scheduled",
    scheduledDate: "Mar 20, 2026 · 6:00 PM",
    thumbnailColor: "from-pink-500 to-rose-600",
  },
  {
    id: 2,
    caption: "5 tools we use daily to manage social media for 12+ brands. Save this for later!",
    type: "Carousel",
    status: "scheduled",
    scheduledDate: "Mar 21, 2026 · 10:00 AM",
    thumbnailColor: "from-orange-400 to-amber-500",
  },
  {
    id: 3,
    caption: "Behind the scenes of our creative process — from brief to final post in 48 hours.",
    type: "Story",
    status: "scheduled",
    scheduledDate: "Mar 22, 2026 · 3:00 PM",
    thumbnailColor: "from-violet-500 to-purple-600",
  },
  {
    id: 4,
    caption: "Draft: New campaign launch for Q2 — needs final copy approval from client.",
    type: "Post",
    status: "draft",
    scheduledDate: "TBD",
    thumbnailColor: "from-gray-600 to-gray-700",
  },
  {
    id: 5,
    caption: "How we grew a client account from 0 to 50K followers in 6 months. Full breakdown.",
    type: "Reel",
    status: "draft",
    scheduledDate: "TBD",
    thumbnailColor: "from-teal-500 to-cyan-600",
  },
  {
    id: 6,
    caption: "Throwback to our campaign for Brand X — the post that changed everything.",
    type: "Carousel",
    status: "published",
    scheduledDate: "Mar 15, 2026",
    thumbnailColor: "from-blue-500 to-indigo-600",
  },
  {
    id: 7,
    caption: "Marketing trends you can not ignore in 2026. Are you ready?",
    type: "Post",
    status: "published",
    scheduledDate: "Mar 12, 2026",
    thumbnailColor: "from-green-500 to-emerald-600",
  },
  {
    id: 8,
    caption: "Client testimonial series — how our strategy doubled their engagement in 90 days.",
    type: "Reel",
    status: "backlog",
    scheduledDate: "TBD",
    thumbnailColor: "from-yellow-500 to-orange-500",
  },
];

const typeColors: Record<PostType, string> = {
  Reel: "bg-pink-500/20 text-pink-300 border-pink-500/30",
  Carousel: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  Story: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  Post: "bg-blue-500/20 text-blue-300 border-blue-500/30",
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
      <div className={`h-40 bg-gradient-to-br ${post.thumbnailColor} relative flex items-center justify-center`}>
        <ImageIcon className="w-10 h-10 text-white/30" />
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
        <ImageIcon className="w-12 h-12 text-gray-700 mx-auto mb-3" />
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

export default function InstagramPage() {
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
          <h1 className="text-3xl font-bold text-white">Instagram Manager</h1>
          <p className="text-gray-400 mt-1">Manage and schedule your Instagram content.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-3 h-8 transition-colors">
            <Plus className="w-4 h-4" />
            Add Post
          </DialogTrigger>
          <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-white text-lg">New Instagram Post</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">Caption</label>
                <Textarea
                  placeholder="Write your caption here..."
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 resize-none min-h-[100px]"
                  value={newPost.caption}
                  onChange={(e) => setNewPost({ ...newPost, caption: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">Post Type</label>
                  <Select defaultValue="" onValueChange={(v) => { if (v) setNewPost({ ...newPost, type: v as string }); }}>
                    <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700">
                      <SelectItem value="Reel" className="text-white hover:bg-gray-700">Reel</SelectItem>
                      <SelectItem value="Carousel" className="text-white hover:bg-gray-700">Carousel</SelectItem>
                      <SelectItem value="Story" className="text-white hover:bg-gray-700">Story</SelectItem>
                      <SelectItem value="Post" className="text-white hover:bg-gray-700">Post</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">Status</label>
                  <Select defaultValue="" onValueChange={(v) => { if (v) setNewPost({ ...newPost, status: v as string }); }}>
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
                className="bg-blue-500 hover:bg-blue-600 text-white"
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
