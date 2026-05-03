import { useState, FormEvent } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface CatalogueFormDialogProps {
  trigger: React.ReactNode;
}

const CatalogueFormDialog = ({ trigger }: CatalogueFormDialogProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submittedData, setSubmittedData] = useState<{ kitType: string; timeline: string }>({ kitType: "", timeline: "" });

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Proudly_Sanatan_Catalogue.pdf";
    link.download = "Proudly_Sanatan_Catalogue.pdf";
    link.click();
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const fd = new FormData(form);

    try {
      const formData = new URLSearchParams();
      formData.append("form-name", "brochure-form");
      formData.append("name", fd.get("name") as string);
      formData.append("email", fd.get("email") as string);
      formData.append("phone", fd.get("phone") as string);
      formData.append("kit-type", fd.get("kit-type") as string);
      formData.append("timeline", fd.get("timeline") as string);

      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
      });

      if (!response.ok) {
        throw new Error(`Netlify form submission failed with status ${response.status}`);
      }

      console.log("Form submitted successfully");
      setSubmittedData({
        kitType: fd.get("kit-type") as string,
        timeline: fd.get("timeline") as string,
      });
      setSubmitted(true);
      form.reset();
      handleDownload();
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog onOpenChange={(open) => {
      if (!open) {
        setSubmitted(false);
      }
    }}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md bg-background border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-foreground font-light tracking-[0.01em]">
            {submitted ? "Your catalogue is ready" : "Download Catalogue"}
          </DialogTitle>
        </DialogHeader>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <p className="text-muted-foreground font-body text-sm mb-6">
              Thank you. Your catalogue is ready.
            </p>
            <button
              onClick={handleDownload}
              className="w-full bg-primary text-primary-foreground px-8 py-3 rounded-sm font-body text-sm tracking-wide hover:bg-wine-light transition-all duration-300"
            >
              Download Catalogue
            </button>
            <a
              href={`https://wa.me/918826264171?text=${encodeURIComponent(`Hi, I downloaded the catalogue from your website. I'm exploring the ${submittedData.kitType} collection. Timeline: ${submittedData.timeline}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full border border-primary text-primary px-8 py-3 rounded-sm font-body text-sm tracking-wide hover:bg-primary/5 transition-all duration-300 text-center"
            >
              Discuss your requirement on WhatsApp →
            </a>
          </div>
        ) : (
          <form
            name="brochure-form"
            onSubmit={onSubmit}
            className="space-y-4"
            data-netlify="true"
          >
            <input type="hidden" name="form-name" value="brochure-form" />
            <div>
              <Label htmlFor="name" className="font-body text-xs text-muted-foreground">Name</Label>
              <Input id="name" name="name" required className="mt-1 rounded-sm" />
            </div>
            <div>
              <Label htmlFor="email" className="font-body text-xs text-muted-foreground">Email</Label>
              <Input id="email" name="email" type="email" required className="mt-1 rounded-sm" />
            </div>
            <div>
              <Label htmlFor="phone" className="font-body text-xs text-muted-foreground">Phone</Label>
              <Input id="phone" name="phone" type="tel" required className="mt-1 rounded-sm" />
            </div>
            <div>
              <Label htmlFor="kit-type" className="font-body text-xs text-muted-foreground">Kit Type</Label>
              <select
                id="kit-type"
                name="kit-type"
                required
                className="mt-1 flex h-10 w-full rounded-sm border border-input bg-background px-3 py-2 text-sm font-body ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Select a collection</option>
                <option value="Shubharambh">Shubharambh</option>
                <option value="Sangam">Sangam</option>
                <option value="Samarpan">Samarpan</option>
              </select>
            </div>
            <div>
              <Label htmlFor="timeline" className="font-body text-xs text-muted-foreground">Timeline</Label>
              <select
                id="timeline"
                name="timeline"
                required
                className="mt-1 flex h-10 w-full rounded-sm border border-input bg-background px-3 py-2 text-sm font-body ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Select timeline</option>
                <option value="Immediately">Immediately</option>
                <option value="1-2 months">Within 1–2 months</option>
                <option value="3-6 months">3–6 months</option>
                <option value="Just exploring">Just exploring</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground py-3 rounded-sm font-body text-sm tracking-wide hover:bg-wine-light transition-all duration-300 disabled:opacity-50"
            >
              {loading ? "Submitting…" : "Get Catalogue"}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CatalogueFormDialog;
