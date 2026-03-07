import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload as UploadIcon, FileText, Video, File, X, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate, Link } from "react-router-dom";

const categories = ["Computer Science", "Mathematics", "Physics", "Chemistry", "Biology", "History", "Literature", "Design", "Other"];

export default function UploadPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [files, setFiles] = useState<File[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [uploading, setUploading] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <p className="text-muted-foreground text-lg">Please log in to upload materials.</p>
            <Link to="/login"><Button variant="gradient">Log in</Button></Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    setFiles((prev) => [...prev, ...Array.from(e.dataTransfer.files)]);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
  };

  const removeFile = (index: number) => setFiles((prev) => prev.filter((_, i) => i !== index));

  const getFileIcon = (type: string) => {
    if (type.startsWith("video")) return <Video className="h-5 w-5 text-kl-blue" />;
    if (type.includes("pdf")) return <FileText className="h-5 w-5 text-kl-orange" />;
    return <File className="h-5 w-5 text-kl-purple" />;
  };

  const handlePublish = async () => {
    if (!title || !category) {
      toast.error("Please fill in the title and category.");
      return;
    }
    setUploading(true);

    try {
      // Upload files to storage
      const fileUrls: string[] = [];
      for (const file of files) {
        const filePath = `${user.id}/${Date.now()}-${file.name}`;
        const { error } = await supabase.storage.from("course-materials").upload(filePath, file);
        if (error) throw error;
        const { data: urlData } = supabase.storage.from("course-materials").getPublicUrl(filePath);
        fileUrls.push(urlData.publicUrl);
      }

      // Insert course record
      const { error } = await supabase.from("courses").insert({
        user_id: user.id,
        title,
        description,
        category: category.toLowerCase().replace(/\s/g, "-"),
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        file_urls: fileUrls,
      });

      if (error) throw error;
      toast.success("Material published successfully!");
      navigate("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="container mx-auto px-4 py-8 flex-1 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Share Knowledge</h1>
          <p className="text-muted-foreground mb-8">Upload your learning materials to help fellow students.</p>

          <div className="space-y-6">
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-10 text-center transition-colors cursor-pointer ${
                dragOver ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
              }`}
              onClick={() => document.getElementById("file-input")?.click()}
            >
              <UploadIcon className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="font-semibold">Drop files here or click to upload</p>
              <p className="text-sm text-muted-foreground mt-1">Videos, PDFs, Documents (max 20MB)</p>
              <input id="file-input" type="file" multiple className="hidden" onChange={handleFileInput} accept="video/*,.pdf,.doc,.docx,.ppt,.pptx" />
            </div>

            {files.length > 0 && (
              <div className="space-y-2">
                {files.map((file, i) => (
                  <div key={i} className="flex items-center gap-3 bg-muted rounded-xl p-3">
                    {getFileIcon(file.type)}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                    <button onClick={() => removeFile(i)} className="p-1 hover:bg-background rounded-lg transition-colors">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" placeholder="e.g., Organic Chemistry – Chapter 5 Notes" className="rounded-xl" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Describe what this material covers..." className="rounded-xl min-h-[100px]" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags (comma separated)</Label>
              <Input id="tags" placeholder="e.g., chemistry, organic, notes" className="rounded-xl" value={tags} onChange={(e) => setTags(e.target.value)} />
            </div>

            <Button variant="gradient" size="lg" className="w-full" onClick={handlePublish} disabled={uploading}>
              {uploading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <UploadIcon className="h-4 w-4 mr-2" />}
              {uploading ? "Publishing..." : "Publish Material"}
            </Button>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
