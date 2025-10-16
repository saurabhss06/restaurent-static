import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { useToast } from "../hooks/use-toast";
import { Shield, Camera, Bell, DoorOpen, Building2, Home, CheckCircle2 } from "lucide-react";
import { COMPANY, SERVICES, HERO_IMAGES, CITIES, TESTIMONIALS, FAQs, saveLead } from "../mock";

function useSEO({ title, description }) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}

function Hero() {
  const [imgIndex, setImgIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setImgIndex((i) => (i + 1) % HERO_IMAGES.length), 4000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-orange-50 via-emerald-50 to-white dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-900" />
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>

            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight">
              India's trusted CCTV & security solutions for home and business
            </h1>
            <p className="mt-4 text-muted-foreground max-w-xl">
              From single-home setups to multi-site enterprises, we design, install and maintain reliable security systems tailored for Indian conditions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact"><Button className="bg-orange-600 hover:bg-orange-700">Get Free Quote</Button></Link>
              <Link to="/services"><Button variant="outline">Explore Services</Button></Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="inline-flex items-center gap-2"><Home size={18} /> Residential</div>
              <div className="inline-flex items-center gap-2"><Building2 size={18} /> Commercial</div>
            </div>
          </div>
          <div className="relative">
            <img src={HERO_IMAGES[imgIndex]} alt="security camera" className="w-full h-[340px] md:h-[420px] object-cover rounded-xl shadow-lg ring-1 ring-black/5" />
            <div className="absolute -bottom-3 -left-3 h-24 w-24 rounded-xl bg-orange-100 blur-2xl" />
            <div className="absolute -top-4 -right-4 h-28 w-28 rounded-full bg-emerald-100 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesGrid() {
  const ICONS = {
    cctv: Camera,
    access: DoorOpen,
    alarm: Bell,
    smart: Shield,
    monitor: CheckCircle2,
    amc: Shield,
  };
  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6 py-14">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-semibold">Our Services</h2>
          <p className="text-muted-foreground">End-to-end solutions for homes, offices, and industries</p>
        </div>
        <Link to="/services"><Button variant="ghost">View all</Button></Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((s) => {
          const Icon = ICONS[s.key] || Shield;
          return (
            <Card key={s.key} className="group relative hover:shadow-md transition-shadow transform-gpu hover:scale-[1.02] duration-300 ease-out border border-border hover:border-emerald-500/60 hover:animate-[borderGlow_1.2s_ease-out]">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-md bg-orange-100 text-orange-700 inline-flex items-center justify-center"><Icon size={20} /></div>
                  <CardTitle className="text-lg">{s.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.features.slice(0,3).map((f) => (
                    <Badge key={f} variant="secondary">{f}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

function WhyUs() {
  const points = [
    "On-site survey and custom planning",
    "Brand agnostic, best-fit hardware",
    "SLA-driven AMC and quick support",
    "Neat, safe & standards-compliant work",
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6 py-14">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h3 className="font-display text-2xl font-semibold">Why choose us</h3>
          <p className="mt-2 text-muted-foreground">We combine local expertise with professional project execution for reliable, long-term security.</p>
          <ul className="mt-4 space-y-3">
            {points.map((p) => (
              <li key={p} className="inline-flex items-center gap-3"><CheckCircle2 className="text-emerald-600" size={20} /> {p}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border bg-card p-6">
          <div className="grid grid-cols-2 gap-4">
            <Stat kpi="2500+" label="Sites Secured" />
            <Stat kpi="120+" label="Cities Covered" />
            <Stat kpi="4.8/5" label="Avg. Rating" />
            <Stat kpi="24x7" label="Support" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ kpi, label }) {
  return (
    <div className="rounded-lg border bg-background p-4">
      <div className="font-display text-2xl font-semibold">{kpi}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

export function HomePage() {
  useSEO({
    title: "WatchYou Services | CCTV & Security Solutions in India",
    description: "CCTV installation, access control, alarm systems, and smart security for homes and businesses across India.",
  });
  return (
    <>
      <Hero />
      <ServicesGrid />
      <WhyUs />
      <section className="mx-auto max-w-7xl px-4 md:px-6 py-14">
        <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-orange-50 dark:bg-gradient-to-br dark:from-emerald-900/30 dark:to-orange-900/20 border dark:border-white/10 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-semibold">Get a free site survey & quote</h3>
            <p className="text-muted-foreground">Expert recommendations tailored to your location and budget.</p>
          </div>
          <Link to="/contact"><Button className="bg-orange-600 hover:bg-orange-700">Request now</Button></Link>
        </div>
      </section>
    </>
  );
}

export function ServicesPage() {
  useSEO({ title: "Services | WatchYou Services", description: "End-to-end CCTV, access control, alarms, AMC, monitoring and smart integrations." });
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-10">
      <h1 className="font-display text-3xl font-semibold">Services</h1>
      <p className="mt-2 text-muted-foreground">Comprehensive security for homes, offices, shops and industries.</p>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((s) => (
          <Card key={s.key} className="group relative hover:shadow-sm transform-gpu hover:scale-[1.02] duration-300 ease-out border border-border hover:border-emerald-500/60 hover:animate-[borderGlow_1.2s_ease-out]">
            <CardHeader>
              <CardTitle>{s.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
              <Separator className="my-4" />
              <ul className="space-y-2 text-sm">
                {s.features.map((f) => (
                  <li key={f} className="inline-flex items-center gap-2"><CheckCircle2 className="text-emerald-600" size={18} /> {f}</li>
                ))}
              </ul>
              <Link to="/contact"><Button className="mt-4 bg-orange-600 hover:bg-orange-700" variant="default">Get quote</Button></Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function AboutPage() {
  useSEO({ title: "About | WatchYou Services", description: "We secure Indian homes and businesses with reliable CCTV and security systems." });
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-10">
      <h1 className="font-display text-3xl font-semibold">About us</h1>
      <p className="mt-2 text-muted-foreground max-w-2xl">We are an India-first security provider delivering CCTV, access control and alarm solutions engineered for local conditions. Our teams combine on-ground experience with high-quality hardware for dependable protection.</p>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Residential</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-foreground">Apartments, villas and societies with neat cabling and mobile view.</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Commercial</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-foreground">Offices, retail and warehouses with attendance & access control.</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Industrial</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-foreground">Factories and large campuses with monitoring and alerts.</CardContent>
        </Card>
      </div>
      <div className="mt-10 grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Testimonials</CardTitle></CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {TESTIMONIALS.map((t) => (
                <li key={t.name} className="rounded-lg border p-4">
                  <div className="font-medium">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.text}</div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>FAQs</CardTitle></CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {FAQs.map((f) => (
                <li key={f.q}>
                  <div className="font-medium">{f.q}</div>
                  <div className="text-sm text-muted-foreground">{f.a}</div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    type: "Residential",
    message: "",
  });

  useSEO({ title: "Contact | WatchYou Services", description: "Get a free site survey and quote for CCTV and security solutions in your city." });

  const isValid = useMemo(() => {
    const phoneOk = /^\+?\d{10,13}$/.test(form.phone.replace(/\s/g, ""));
    const emailOk = !form.email || /.+@.+\..+/.test(form.email);
    return form.name && phoneOk && form.city && emailOk;
  }, [form]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!isValid) {
      toast({ title: "Please complete the form", description: "Name, valid phone and city are required.", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      saveLead(form); // mocked local save
      toast({ title: "Request submitted", description: "Our team will contact you shortly." });
      setForm({ name: "", phone: "", email: "", city: "", type: form.type, message: "" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-10">
      <h1 className="font-display text-3xl font-semibold">Contact us</h1>
      <p className="mt-2 text-muted-foreground">Get a free site survey and a no-obligation quote.</p>
      <div className="mt-8 grid md:grid-cols-5 gap-8">
        <form onSubmit={onSubmit} className="md:col-span-3 rounded-xl border p-6">
          <div className="grid gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm">Full name</label>
                <Input name="name" value={form.name} onChange={onChange} placeholder="Enter your name" />
              </div>
              <div>
                <label className="text-sm">Phone (India)</label>
                <Input name="phone" value={form.phone} onChange={onChange} placeholder="e.g. 9876543210" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm">Email (optional)</label>
                <Input name="email" value={form.email} onChange={onChange} placeholder="you@example.com" />
              </div>
              <div>
                <label className="text-sm">City</label>
                <Select value={form.city} onValueChange={(v) => setForm((f) => ({ ...f, city: v }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    {CITIES.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm">Customer type</label>
                <div className="flex gap-2">
                  {['Residential','Commercial'].map((t) => (
                    <Button key={t} type="button" variant={form.type === t ? 'default' : 'outline'} className={form.type === t ? 'bg-orange-600 hover:bg-orange-700' : ''} onClick={() => setForm((f) => ({ ...f, type: t }))}>{t}</Button>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <label className="text-sm">Message</label>
              <Textarea name="message" value={form.message} onChange={onChange} placeholder="Tell us about your requirement" rows={4} />
            </div>
            <div>
              <Button disabled={!isValid || loading} className="bg-orange-600 hover:bg-orange-700">{loading ? 'Submitting...' : 'Submit request'}</Button>
            </div>
          </div>
        </form>
        <div className="md:col-span-2 space-y-4">
          <Card>
            <CardHeader><CardTitle>Contact details</CardTitle></CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <div>Email: <a href={`mailto:${COMPANY.email}`} className="underline underline-offset-4">{COMPANY.email}</a></div>
              <div>Phone: <a href={`tel:${COMPANY.phone}`} className="underline underline-offset-4">{COMPANY.phone}</a></div>
              <div>Service: {COMPANY.address}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Why contact us?</CardTitle></CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              • Free expert site survey<br />
              • Transparent itemized quote<br />
              • Quick installation timelines
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
