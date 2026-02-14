import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { phones as initialPhones, brands, categories } from "@/data/phones";
import { Phone } from "@/types/phone";
import { toast } from "sonner";

const emptyPhone: Partial<Phone> = {
  name: "", brand: "", price: 0, image: "", condition: "new", stock: 0,
  rating: 0, reviews: 0, description: "", category: "",
  specs: { display: "", processor: "", ram: "", storage: "", camera: "", battery: "" },
};

const AdminPhones = () => {
  const [phoneList, setPhoneList] = useState<Phone[]>(initialPhones);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Phone | null>(null);
  const [form, setForm] = useState<Partial<Phone>>(emptyPhone);

  const filtered = phoneList.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.brand.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => {
    setEditing(null);
    setForm({ ...emptyPhone, specs: { ...emptyPhone.specs! } });
    setDialogOpen(true);
  };

  const openEdit = (phone: Phone) => {
    setEditing(phone);
    setForm({ ...phone, specs: { ...phone.specs } });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (!form.name || !form.brand || !form.price) {
      toast.error("Please fill in required fields");
      return;
    }
    if (editing) {
      setPhoneList((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...form } as Phone : p)));
      toast.success("Phone updated successfully");
    } else {
      const newPhone: Phone = {
        ...form,
        id: form.name!.toLowerCase().replace(/\s+/g, "-") + "-" + Date.now(),
        rating: 0,
        reviews: 0,
      } as Phone;
      setPhoneList((prev) => [...prev, newPhone]);
      toast.success("Phone added successfully");
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setPhoneList((prev) => prev.filter((p) => p.id !== id));
    toast.success("Phone deleted");
  };

  const updateForm = (key: string, value: any) => setForm((prev) => ({ ...prev, [key]: value }));
  const updateSpec = (key: string, value: string) =>
    setForm((prev) => ({ ...prev, specs: { ...prev.specs!, [key]: value } }));

  return (
    <>
      <Helmet><title>Manage Phones - Admin</title></Helmet>
      <Layout>
        <div className="container py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold">Manage Phones</h1>
              <p className="text-muted-foreground">{phoneList.length} products</p>
            </div>
            <Button onClick={openCreate}><Plus className="h-4 w-4 mr-2" />Add Phone</Button>
          </div>

          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search phones..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 max-w-sm" />
          </div>

          <div className="rounded-xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-4 font-medium text-sm">Product</th>
                    <th className="text-left p-4 font-medium text-sm">Brand</th>
                    <th className="text-left p-4 font-medium text-sm">Price</th>
                    <th className="text-left p-4 font-medium text-sm">Stock</th>
                    <th className="text-left p-4 font-medium text-sm">Condition</th>
                    <th className="text-right p-4 font-medium text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((phone) => (
                    <tr key={phone.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-smooth">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={phone.image} alt={phone.name} className="h-10 w-10 rounded-lg object-cover" />
                          <span className="font-medium">{phone.name}</span>
                        </div>
                      </td>
                      <td className="p-4 text-muted-foreground">{phone.brand}</td>
                      <td className="p-4 font-medium">${phone.price}</td>
                      <td className="p-4">
                        <Badge variant={phone.stock > 10 ? "default" : "destructive"}>
                          {phone.stock}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <Badge variant="secondary">{phone.condition}</Badge>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={() => openEdit(phone)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(phone.id)} className="text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Add/Edit Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editing ? "Edit Phone" : "Add New Phone"}</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Name *</Label>
                <Input value={form.name || ""} onChange={(e) => updateForm("name", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Brand *</Label>
                <Select value={form.brand || ""} onValueChange={(v) => updateForm("brand", v)}>
                  <SelectTrigger><SelectValue placeholder="Select brand" /></SelectTrigger>
                  <SelectContent>
                    {brands.map((b) => <SelectItem key={b.id} value={b.name}>{b.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Price *</Label>
                <Input type="number" value={form.price || ""} onChange={(e) => updateForm("price", Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Original Price</Label>
                <Input type="number" value={form.originalPrice || ""} onChange={(e) => updateForm("originalPrice", Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Stock</Label>
                <Input type="number" value={form.stock || ""} onChange={(e) => updateForm("stock", Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Condition</Label>
                <Select value={form.condition || "new"} onValueChange={(v) => updateForm("condition", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="like-new">Like New</SelectItem>
                    <SelectItem value="good">Good</SelectItem>
                    <SelectItem value="fair">Fair</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={form.category || ""} onValueChange={(v) => updateForm("category", v)}>
                  <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Image URL</Label>
                <Input value={form.image || ""} onChange={(e) => updateForm("image", e.target.value)} />
              </div>
              <div className="sm:col-span-2 space-y-2">
                <Label>Description</Label>
                <Textarea value={form.description || ""} onChange={(e) => updateForm("description", e.target.value)} rows={3} />
              </div>
              <div className="sm:col-span-2">
                <p className="font-medium mb-2">Specifications</p>
                <div className="grid grid-cols-2 gap-3">
                  {["display", "processor", "ram", "storage", "camera", "battery"].map((key) => (
                    <div key={key} className="space-y-1">
                      <Label className="capitalize">{key}</Label>
                      <Input value={(form.specs as any)?.[key] || ""} onChange={(e) => updateSpec(key, e.target.value)} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSave}>{editing ? "Save Changes" : "Add Phone"}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Layout>
    </>
  );
};

export default AdminPhones;
