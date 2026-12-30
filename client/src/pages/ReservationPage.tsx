import { useSearch } from "wouter";
import waiter from "@assets/ukiran/manatiang-piriang.webp";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { CalendarDays, CheckCircle2, Loader2, Users } from "lucide-react";
import { ReservationHoneypot, RESERVATION_HONEYPOT_FIELD } from "@/components/ReservationHoneypot";
import PublicPageLayout from "@/components/PublicPageLayout";
import PageHero from "@/components/PageHero";
import SEOHead from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, parseApiError } from "@/lib/queryClient";
import { OUTLETS, todayISO, whatsappForOutlet } from "@/lib/siteContent";
import {
  availableTimeSlotsForDate,
  isValidWhatsApp,
  normalizeWhatsAppInput,
  validateReservationDateTime,
} from "@shared/reservation-utils";
import { useSiteLanguage } from "@/lib/language";
import PrivacyConsentField from "@/components/PrivacyConsentField";
import type { PublicReservationStatusPayload } from "@shared/public-reservation";
import { cancelWhatsAppTab, completeWhatsAppTab, openPendingWhatsAppTab } from "@/lib/whatsapp";
import { buildReservationWhatsAppUrl } from "@/lib/reservation-wa";

function ReservationStatusPanel({
  reservationId,
  lang,
}: {
  reservationId: string;
  lang: "ID" | "EN";
}) {
  const [data, setData] = useState<PublicReservationStatusPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkStatus = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/reservations/${reservationId}/status`);
      const json = await res.json();
      if (!json.success) {
        throw new Error(json.message || (lang === "ID" ? "Gagal memuat status" : "Failed to load status"));
      }
      setData(json.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : lang === "ID" ? "Gagal memuat status" : "Failed to load status");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2 text-left max-w-md mx-auto">
      <Button variant="etiketGaris" onClick={checkStatus} disabled={loading}>
        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        {lang === "ID" ? "Cek status reservasi" : "Check reservation status"}
      </Button>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {data ? (
        <p className="text-sm text-muted-foreground">
          {lang === "ID" ? "Status" : "Status"}: <strong>{data.statusLabel}</strong> ·{" "}
          {data.tanggalReservasi} {data.waktuReservasi} WIB · {data.outletLabel}
        </p>
      ) : null}
    </div>
  );
}

const outletIds = OUTLETS.map((o) => o.id) as [string, ...string[]];

const reservationFormSchema = z.object({
  namaLengkap: z.string().min(2, "Nama lengkap wajib diisi"),
  noWhatsApp: z
    .string()
    .min(1, "Nomor WhatsApp wajib diisi")
    .refine((val) => isValidWhatsApp(val), {
      message: "Nomor WhatsApp tidak valid. Gunakan format 08xxxxxxxxxx",
    }),
  email: z
    .string()
    .optional()
    .refine(
      (val) => !val || val.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
      { message: "Email tidak valid" },
    ),
  outlet: z.enum(outletIds, { errorMap: () => ({ message: "Pilih outlet" }) }),
  tanggalReservasi: z
    .string()
    .min(1, "Tanggal reservasi wajib diisi")
    .refine((val) => val >= todayISO(), {
      message: "Tanggal reservasi tidak boleh di masa lalu",
    }),
  waktuReservasi: z.string().min(1, "Pilih waktu reservasi"),
  jumlahTamu: z.coerce.number().int().min(1, "Minimal 1 tamu").max(50, "Maksimal 50 tamu"),
  tipeMeja: z.enum(["reguler", "vip"], { errorMap: () => ({ message: "Pilih tipe meja" }) }),
  catatan: z.string().max(500).optional(),
}).superRefine((data, ctx) => {
  const err = validateReservationDateTime(data.tanggalReservasi, data.waktuReservasi);
  if (err) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: err,
      path: ["waktuReservasi"],
    });
  }
});

type ReservationFormData = z.infer<typeof reservationFormSchema>;

/** Tombol di halaman outlet membawa pilihan cabang dan jenis meja: /reservasi?outlet=bintaro&meja=vip */
function choiceFromLink(search: string) {
  const query = new URLSearchParams(search);
  const outlet = OUTLETS.find((o) => o.id === query.get("outlet"))?.id;
  const tipeMeja: "vip" | "reguler" = query.get("meja") === "vip" ? "vip" : "reguler";
  return { outlet, tipeMeja };
}

export default function ReservationPage() {
  const { toast } = useToast();
  const { lang } = useSiteLanguage();
  const fromLink = choiceFromLink(useSearch());
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [submittedOutlet, setSubmittedOutlet] = useState<string>(OUTLETS[0].id);
  const [submittedNama, setSubmittedNama] = useState("");

  const form = useForm<ReservationFormData>({
    resolver: zodResolver(reservationFormSchema),
    defaultValues: {
      namaLengkap: "",
      noWhatsApp: "",
      email: "",
      outlet: fromLink.outlet,
      tanggalReservasi: todayISO(),
      waktuReservasi: "18:00",
      jumlahTamu: 2,
      tipeMeja: fromLink.tipeMeja,
      catatan: "",
    },
  });

  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const honeypotRef = useRef<HTMLInputElement>(null);

  const mutation = useMutation({
    mutationFn: async (data: ReservationFormData) => {
      const honeypot = honeypotRef.current?.value?.trim() ?? "";
      if (honeypot) {
        return { success: true, data: null, skipped: true as const };
      }

      const waTab = openPendingWhatsAppTab();
      try {
        const emailTrimmed = data.email?.trim() ?? "";
        const payload = {
          namaLengkap: data.namaLengkap.trim(),
          noWhatsApp: normalizeWhatsAppInput(data.noWhatsApp),
          outlet: data.outlet,
          tanggalReservasi: data.tanggalReservasi,
          waktuReservasi: data.waktuReservasi,
          jumlahTamu: data.jumlahTamu,
          tipeMeja: data.tipeMeja,
          ...(emailTrimmed ? { email: emailTrimmed } : {}),
          ...(data.catatan?.trim() ? { catatan: data.catatan.trim() } : {}),
          [RESERVATION_HONEYPOT_FIELD]: "",
        };
        const res = await apiRequest("POST", "/api/reservations", payload);
        const result = await res.json();
        if (!result.success || !result.data?.id) {
          cancelWhatsAppTab(waTab);
          return result;
        }

        completeWhatsAppTab(
          waTab,
          buildReservationWhatsAppUrl({
            reservationId: result.data.id,
            outletId: data.outlet,
            namaLengkap: data.namaLengkap,
            tanggal: data.tanggalReservasi,
            waktu: data.waktuReservasi,
            jumlahTamu: data.jumlahTamu,
          }),
        );
        return { ...result, outlet: data.outlet, namaLengkap: data.namaLengkap };
      } catch (err) {
        cancelWhatsAppTab(waTab);
        throw err;
      }
    },
    onSuccess: (result) => {
      if (result.success && result.data?.id) {
        setSubmittedId(result.data.id);
        setSubmittedOutlet(result.outlet ?? form.getValues("outlet"));
        setSubmittedNama(result.namaLengkap ?? "");
        toast({
          title: lang === "ID" ? "Reservasi terkirim" : "Reservation submitted",
          description:
            lang === "ID"
              ? "Data tersimpan. Lanjutkan konfirmasi di WhatsApp."
              : "Saved. Continue confirmation on WhatsApp.",
        });
        form.reset({
          namaLengkap: "",
          noWhatsApp: "",
          email: "",
          outlet: undefined,
          tanggalReservasi: todayISO(),
          waktuReservasi: "18:00",
          jumlahTamu: 2,
          tipeMeja: "reguler",
          catatan: "",
        });
        setPrivacyAccepted(false);
      } else if (!result.skipped) {
        toast({
          title: "Gagal",
          description:
            result.message || (lang === "ID" ? "Reservasi gagal dikirim" : "Reservation failed"),
          variant: "destructive",
        });
      }
    },
    onError: (err) => {
      toast({
        title: "Gagal",
        description: parseApiError(err),
        variant: "destructive",
      });
    },
  });

  const minDate = todayISO();
  const selectedDate = form.watch("tanggalReservasi");
  const selectedTime = form.watch("waktuReservasi");

  const timeSlots = useMemo(
    () => availableTimeSlotsForDate(selectedDate || minDate),
    [selectedDate, minDate],
  );

  useEffect(() => {
    if (timeSlots.length === 0) return;
    if (!timeSlots.includes(selectedTime as (typeof timeSlots)[number])) {
      form.setValue("waktuReservasi", timeSlots[0], { shouldValidate: true });
    }
  }, [form, selectedTime, timeSlots]);

  return (
    <PublicPageLayout>
      <SEOHead pageKey="reservation" />

      <PageHero photo="page.reservasi" title={lang === "ID" ? "Reservasi Meja" : "Table Reservation"} subtitle={lang === "ID"
                ? "Pesan meja di cabang Gadang Barubah Cikarang atau Bintaro — meja reguler atau VIP room untuk acara spesial Anda."
                : "Book your table at Gadang Barubah Cikarang or Bintaro branch — regular table or VIP room for your special occasion."} />

      <div className="page-body lg:grid lg:grid-cols-[minmax(0,42rem)_minmax(0,1fr)] lg:items-start lg:gap-12">
        <div className="max-w-2xl space-y-8">

          {submittedId ? (
            <Card className="border-green-200 bg-green-50/50 dark:bg-green-950/20">
              <CardContent className="p-6 sm:p-8 space-y-4">
                <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto" />
                <h2 className="text-xl font-semibold">
                  {lang === "ID" ? "Permintaan Reservasi Diterima" : "Reservation Request Received"}
                </h2>
                <p className="text-muted-foreground">
                  {lang === "ID"
                    ? "Data tersimpan di sistem. Lanjutkan chat WhatsApp ke admin outlet (tab baru). ID reservasi: "
                    : "Saved in our system. Continue WhatsApp chat with the outlet admin (new tab). Reservation ID: "}
                  <span className="font-mono text-sm">{submittedId.slice(0, 8)}</span>
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button variant="etiket" asChild>
                    <a
                      href={buildReservationWhatsAppUrl({
                        reservationId: submittedId,
                        outletId: submittedOutlet,
                        namaLengkap: submittedNama,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {lang === "ID"
                        ? `WhatsApp ${whatsappForOutlet(submittedOutlet).labelID}`
                        : `WhatsApp ${whatsappForOutlet(submittedOutlet).labelEN}`}
                    </a>
                  </Button>
                  <Button asChild variant="etiketGaris">
                    <a href={`/cek-reservasi/${submittedId}`}>
                      {lang === "ID" ? "Lihat bukti status" : "View status proof"}
                    </a>
                  </Button>
                  <ReservationStatusPanel reservationId={submittedId} lang={lang} />
                  <Button variant="etiketGaris" onClick={() => setSubmittedId(null)}>
                    {lang === "ID" ? "Buat Reservasi Lain" : "Create Another Reservation"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="etiket border-0 bg-transparent shadow-none">
              <CardContent className="p-0">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit((data) => {
                      if (!privacyAccepted) {
                        toast({
                          title: lang === "ID" ? "Persetujuan diperlukan" : "Consent required",
                          description:
                            lang === "ID"
                              ? "Centang Syarat & Ketentuan serta Kebijakan Privasi."
                              : "Please accept the Terms and Privacy Policy.",
                          variant: "destructive",
                        });
                        return;
                      }
                      mutation.mutate(data);
                    })}
                    className="relative space-y-5"
                  >
                    <ReservationHoneypot ref={honeypotRef} />
                    <FormField
                      control={form.control}
                      name="namaLengkap"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{lang === "ID" ? "Nama Lengkap" : "Full Name"}</FormLabel>
                          <FormControl>
                            <Input placeholder={lang === "ID" ? "Contoh: Budi Santoso" : "Example: John Doe"} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="noWhatsApp"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{lang === "ID" ? "Nomor WhatsApp" : "WhatsApp Number"}</FormLabel>
                            <FormControl>
                              <Input placeholder="08xxxxxxxxxx" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{lang === "ID" ? "Email (opsional)" : "Email (optional)"}</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="email@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="outlet"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{lang === "ID" ? "Outlet" : "Outlet"}</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value ?? ""}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder={lang === "ID" ? "Pilih outlet" : "Select outlet"} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {OUTLETS.map((o) => (
                                <SelectItem key={o.id} value={o.id}>
                                  {o.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="tanggalReservasi"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{lang === "ID" ? "Tanggal" : "Date"}</FormLabel>
                            <div className="flex gap-2">
                              <FormControl>
                                <Input type="date" min={minDate} className="flex-1" {...field} />
                              </FormControl>
                              <Button
                                type="button"
                                variant={field.value === minDate ? "default" : "outline"}
                                className="shrink-0"
                                onClick={() => form.setValue("tanggalReservasi", minDate)}
                              >
                                {lang === "ID" ? "Hari Ini" : "Today"}
                              </Button>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="waktuReservasi"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{lang === "ID" ? "Waktu" : "Time"}</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder={lang === "ID" ? "Pilih waktu" : "Select time"} />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {timeSlots.map((slot) => (
                                  <SelectItem key={slot} value={slot}>
                                    {slot} {lang === "ID" ? "WIB" : ""}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="jumlahTamu"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{lang === "ID" ? "Jumlah Tamu" : "Guests"}</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input type="number" min={1} max={50} className="pl-9" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="tipeMeja"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{lang === "ID" ? "Tipe Meja" : "Table Type"}</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder={lang === "ID" ? "Pilih tipe meja" : "Select table type"} />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="reguler">{lang === "ID" ? "Meja Reguler" : "Regular Table"}</SelectItem>
                                <SelectItem value="vip">VIP Room</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="catatan"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{lang === "ID" ? "Catatan (opsional)" : "Notes (optional)"}</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder={
                                lang === "ID"
                                  ? "Permintaan khusus, alergi makanan, acara ulang tahun, dll."
                                  : "Special requests, food allergies, birthday event, etc."
                              }
                              rows={3}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <PrivacyConsentField
                      checked={privacyAccepted}
                      onCheckedChange={setPrivacyAccepted}
                      lang={lang}
                      id="reservation-privacy-consent"
                      className="pt-2"
                    />

                    <Button variant="etiket"
                      type="submit"
                      className="w-full"
                      disabled={mutation.isPending || timeSlots.length === 0}
                    >
                      {mutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          {lang === "ID" ? "Mengirim..." : "Submitting..."}
                        </>
                      ) : (
                        <>
                          <CalendarDays className="mr-2 h-4 w-4" />
                          {lang === "ID" ? "Kirim Permintaan Reservasi" : "Submit Reservation Request"}
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          )}

          <p className="text-muted-foreground">
            {lang === "ID"
              ? "Jam operasional: 11:00 – 22:00 WIB. Reservasi VIP room disarankan H-1"
              : "Operating hours: 11:00 – 22:00. VIP room reservation is recommended 1 day in advance"}
          </p>
        </div>
        <img
          src={waiter}
          alt="Gambar cukil pelayan rumah makan Padang membawa susunan piring di lengannya"
          className="hidden aspect-[4/5] w-full object-cover object-[35%_50%] lg:sticky lg:top-28 lg:block"
          loading="lazy"
        />
      </div>
    </PublicPageLayout>
  );
}
