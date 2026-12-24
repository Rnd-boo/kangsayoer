import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function AccordionDemo() {
  return (
    <Accordion className="mx-auto 2xl:mt-20 mt-12 xl:mb-8 mb-4 w-full max-w-3xl px-8 lg:px-6">
      <h2 className="text-center font-semibold text-2xl mb-3">FAQ</h2>
      <AccordionItem value="shipping">
        <AccordionTrigger>
          Apakah saya bisa menentukan jadwal pengiriman?
        </AccordionTrigger>
        <AccordionContent>
          Jadwal pengantaran fleksibel sesuai kebutuhan.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>
          Apakah produk yang diterima bisa ditukar?
        </AccordionTrigger>
        <AccordionContent>
          Bisa. Penukaran berlaku apabila sayuran yang diterima dalam kondisi
          kurang baik atau terdapat ketidaksesuaian produk akibat kesalahan
          pembelian oleh tim Kang Sayoer, selama spesifikasi pesanan telah
          disampaikan dengan jelas.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger>
          Bagaimana cara menghubungi customer support?
        </AccordionTrigger>
        <AccordionContent>
          Anda dapat menghubungi tim Kang Sayoer melalui email, WhatsApp, maupun
          panggilan telepon. Kami akan berupaya merespons setiap pertanyaan
          dalam waktu maksimal 24 jam pada hari kerja.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="off">
        <AccordionTrigger>Bagaimana memesan pada hari libur?</AccordionTrigger>
        <AccordionContent>
          <span className="font-medium">Kami tersedia setiap hari.</span> Untuk
          pemesanan hari libur dilakukan H-1 kebutuhan.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
