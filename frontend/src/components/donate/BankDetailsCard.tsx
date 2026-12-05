import { Landmark, QrCode, PhoneCall } from "lucide-react";

export function BankDetailsCard() {
  return (
    <div className="space-y-4 rounded-2xl border border-[#E2D6C3] bg-[#F4EFE6] p-5">
      <div className="flex items-center gap-2 border-b border-[#E2D6C3] pb-3">
        <Landmark className="h-5 w-5 text-[#E06D1B]" />
        <div>
          <h3 className="font-serif text-base font-bold text-[#2C221E]">
            Direct Bank &amp; QR Transfer
          </h3>
          <p className="text-xs text-muted-foreground">
            Prefer direct mobile banking? Scan or transfer below
          </p>
        </div>
      </div>

      {/* Placeholder for Temple Official Fonepay / Bank QR */}
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#C59B27] bg-white p-5 text-center">
        <QrCode className="mb-2 h-16 w-16 text-[#2C221E]/70" />
        <p className="text-xs font-semibold text-[#2C221E]">
          ISKCON Mahendranagar Official QR
        </p>
        <p className="mt-0.5 text-[11px] text-muted-foreground">
          Place your temple Fonepay / eSewa merchant QR image here
        </p>
      </div>

      <div className="space-y-1.5 rounded-xl bg-white p-3.5 text-xs text-[#2C221E]">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Account Name:</span>
          <span className="font-semibold">ISKCON Mahendranagar</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Bank:</span>
          <span className="font-semibold">Update Bank Name</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Account No:</span>
          <span className="font-mono font-semibold">XXXX-XXXX-XXXX</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Branch:</span>
          <span className="font-semibold">Mahendranagar, Kanchanpur</span>
        </div>
      </div>

      <div className="flex items-start gap-2 text-[11px] text-muted-foreground">
        <PhoneCall className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E06D1B]" />
        <span>
          After direct bank transfer, send your transaction screenshot on WhatsApp/Viber to the
          temple office for an official receipt.
        </span>
      </div>
    </div>
  );
}