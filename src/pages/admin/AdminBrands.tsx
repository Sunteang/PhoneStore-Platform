import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Plus, Pencil, Trash2 } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { brands as initialBrands, categories as initialCategories } from "@/data/phones";
import { Brand, Category } from "@/types/phone";
import { toast } from "sonner";
import { LogoImage } from "@/components/LogoImage";

const AdminBrands = () => {
  const [brandList, setBrandList] = useState<Brand[]>(initialBrands);
  const [categoryList, setCategoryList] = useState<Category[]>(initialCategories);
  const [brandDialog, setBrandDialog] = useState(false);
  const [catDialog, setCatDialog] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [brandForm, setBrandForm] = useState({ name: "", logo: "" });
  const [catForm, setCatForm] = useState({ name: "", icon: "" });

  // Brand CRUD
  const openBrandCreate = () => { setEditingBrand(null); setBrandForm({ name: "", logo: "" }); setBrandDialog(true); };
  const openBrandEdit = (b: Brand) => { setEditingBrand(b); setBrandForm({ name: b.name, logo: b.logo }); setBrandDialog(true); };
  const saveBrand = () => {
    if (!brandForm.name) { toast.error("Name is required"); return; }
    if (editingBrand) {
      setBrandList((prev) => prev.map((b) => b.id === editingBrand.id ? { ...b, name: brandForm.name, logo: brandForm.logo } : b));
      toast.success("Brand updated");
    } else {
      setBrandList((prev) => [...prev, { id: brandForm.name.toLowerCase().replace(/\s+/g, "-"), name: brandForm.name, logo: brandForm.logo || "📱", count: 0 }]);
      toast.success("Brand added");
    }
    setBrandDialog(false);
  };
  const deleteBrand = (id: string) => { setBrandList((prev) => prev.filter((b) => b.id !== id)); toast.success("Brand deleted"); };

  // Category CRUD
  const openCatCreate = () => { setEditingCat(null); setCatForm({ name: "", icon: "" }); setCatDialog(true); };
  const openCatEdit = (c: Category) => { setEditingCat(c); setCatForm({ name: c.name, icon: c.icon }); setCatDialog(true); };
  const saveCat = () => {
    if (!catForm.name) { toast.error("Name is required"); return; }
    if (editingCat) {
      setCategoryList((prev) => prev.map((c) => c.id === editingCat.id ? { ...c, name: catForm.name, icon: catForm.icon } : c));
      toast.success("Category updated");
    } else {
      setCategoryList((prev) => [...prev, { id: catForm.name.toLowerCase().replace(/\s+/g, "-"), name: catForm.name, icon: catForm.icon || "📦", count: 0 }]);
      toast.success("Category added");
    }
    setCatDialog(false);
  };
  const deleteCat = (id: string) => { setCategoryList((prev) => prev.filter((c) => c.id !== id)); toast.success("Category deleted"); };

  return (
    <>
      <Helmet><title>Brands & Categories - Admin</title></Helmet>
      <Layout>
        <div className="container py-8">
          <h1 className="text-3xl font-bold mb-8">Brands & Categories</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Brands */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Brands</CardTitle>
                <Button size="sm" onClick={openBrandCreate}><Plus className="h-4 w-4 mr-1" />Add</Button>
              </CardHeader>
              <CardContent className="space-y-2">
                {brandList.map((b) => (
                  <div key={b.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <LogoImage
                        logo={b.logo}
                        name={b.name}
                        size={40}
                      />
                      <div>
                        <p className="font-medium">{b.name}</p>
                        <p className="text-sm text-muted-foreground">{b.count} phones</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openBrandEdit(b)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => deleteBrand(b.id)} className="text-destructive"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Categories */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Categories</CardTitle>
                <Button size="sm" onClick={openCatCreate}><Plus className="h-4 w-4 mr-1" />Add</Button>
              </CardHeader>
              <CardContent className="space-y-2">
                {categoryList.map((c) => (
                  <div key={c.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{c.icon}</span>
                      <div>
                        <p className="font-medium">{c.name}</p>
                        <p className="text-sm text-muted-foreground">{c.count} phones</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openCatEdit(c)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => deleteCat(c.id)} className="text-destructive"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Brand Dialog */}
        <Dialog open={brandDialog} onOpenChange={setBrandDialog}>
          <DialogContent>
            <DialogHeader><DialogTitle>{editingBrand ? "Edit Brand" : "Add Brand"}</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2"><Label>Name</Label><Input value={brandForm.name} onChange={(e) => setBrandForm({ ...brandForm, name: e.target.value })} /></div>
              <div className="space-y-2"><Label>Logo (emoji)</Label><Input value={brandForm.logo} onChange={(e) => setBrandForm({ ...brandForm, logo: e.target.value })} placeholder="📱" /></div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setBrandDialog(false)}>Cancel</Button>
              <Button onClick={saveBrand}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Category Dialog */}
        <Dialog open={catDialog} onOpenChange={setCatDialog}>
          <DialogContent>
            <DialogHeader><DialogTitle>{editingCat ? "Edit Category" : "Add Category"}</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2"><Label>Name</Label><Input value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} /></div>
              <div className="space-y-2"><Label>Icon (emoji)</Label><Input value={catForm.icon} onChange={(e) => setCatForm({ ...catForm, icon: e.target.value })} placeholder="📦" /></div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCatDialog(false)}>Cancel</Button>
              <Button onClick={saveCat}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Layout>
    </>
  );
};

export default AdminBrands;
