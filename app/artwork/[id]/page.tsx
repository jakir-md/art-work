
import Link from "next/link";
import Image from "next/image";

export default async function ArtworkDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="pt-32 pb-24 px-8 md:px-16 min-h-screen">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Breadcrumbs / Back Action */}
        <div className="lg:col-span-12 mb-4">
          <Link
            href="/archive"
            className="flex items-center gap-2 font-sans text-[var(--color-on-surface-variant)] text-xs uppercase tracking-[0.2em] group w-max"
          >
            <span className="material-symbols-outlined text-sm group-hover:-translate-x-1 transition-transform">
              arrow_back
            </span>
            Back to Gallery
          </Link>
        </div>

        {/* Prominent Image Section (The Exhibit) */}
        <div className="lg:col-span-7">
          <div className="bg-[var(--color-surface-container-low)] p-6 md:p-12 transition-all duration-500 ease-in-out">
            <img
              className="w-full h-auto object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700 shadow-none border-none"
              alt="Artwork Full Detail"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgDXElkwBGoIfrnMnX4dZ0CgZMBCQaHwa2lf2DImIKT3r0ryCUrfLLe2ZtI9229TDeomzjL5cJM9NjdpErzgeme6eHUYJmDXms3T--UN3amNWK0ojc11TcrOz76cLVMJ78jVS0UNafLDIqvrb-D_LCTqsdahQHWlgx9Nu6KOvHAi30iA2m-4vlXcgx9stTfc8enfeyD4knFrR6cgTldBJ9nAEJOiDWovnAf7dpx2s0ld6JJp1vbF9XuRQbu-oASPdr47ebkRFxeYs"
            />
            <div className="mt-8 flex justify-between items-center">
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[var(--color-on-surface-variant)]">
                Detail View — No. {id || "402"}
              </span>
              <div className="flex gap-4">
                <button className="material-symbols-outlined text-[var(--color-on-surface-variant)] hover:text-[var(--color-tertiary)] transition-colors">
                  zoom_in
                </button>
                <button className="material-symbols-outlined text-[var(--color-on-surface-variant)] hover:text-[var(--color-tertiary)] transition-colors">
                  fullscreen
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Artwork Information Section */}
        <div className="lg:col-span-5 sticky top-40 space-y-12">
          {/* Header */}
          <header className="space-y-4">
            <p className="text-[var(--color-tertiary)] text-xs uppercase tracking-[0.4em] font-medium font-sans">
              The Solstice Series
            </p>
            <h1 className="text-5xl md:text-6xl font-serif tracking-tighter leading-none text-[var(--color-on-surface)]">
              Echo of the Monolith
            </h1>
            <div className="flex items-center gap-4 py-4">
              <span className="h-[1px] w-12 bg-[var(--color-outline-variant)] opacity-30"></span>
              <p className="text-[var(--color-on-surface-variant)] italic font-serif">
                Original work by Julian Voss
              </p>
            </div>
          </header>

          {/* Detailed Specs */}
          <div className="grid grid-cols-2 gap-8 border-y border-[var(--color-outline-variant)]/10 py-10 font-sans">
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-widest text-[var(--color-on-surface-variant)] opacity-70 font-semibold">
                Medium
              </p>
              <p className="text-[var(--color-on-surface)] text-sm font-medium">
                Oil and Graphite on Belgian Linen
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-widest text-[var(--color-on-surface-variant)] opacity-70 font-semibold">
                Dimensions
              </p>
              <p className="text-[var(--color-on-surface)] text-sm font-medium">
                180 x 240 cm (71 x 94 in)
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-widest text-[var(--color-on-surface-variant)] opacity-70 font-semibold">
                Year
              </p>
              <p className="text-[var(--color-on-surface)] text-sm font-medium">
                2024
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-widest text-[var(--color-on-surface-variant)] opacity-70 font-semibold">
                Status
              </p>
              <p className="text-[var(--color-on-surface)] text-sm font-medium">
                Available for Inquiry
              </p>
            </div>
          </div>

          {/* Inspiration & Narrative */}
          <article className="space-y-6">
            <h3 className="text-lg font-serif italic">The Inspiration</h3>
            <p className="text-[var(--color-on-surface-variant)] leading-relaxed text-sm font-sans">
              This piece explores the intersection of geological permanence and atmospheric transience. The central form, a stark, charcoal-toned monolith, represents the "unmovable," while the surrounding textured linen speaks to the erosive power of light and time.
            </p>
            <p className="text-[var(--color-on-surface-variant)] leading-relaxed text-sm font-sans">
              Julian Voss captures the silence of high-altitude deserts, where the air is thin and the boundary between the earth and the void feels precariously slim.
            </p>
          </article>

          {/* Actions */}
          <div className="pt-8 flex flex-col gap-6">
            <button className="bg-[var(--color-primary)] text-[var(--color-on-primary)] py-5 px-12 text-sm tracking-widest uppercase font-semibold hover:bg-[var(--color-tertiary)] transition-colors duration-300 w-full md:w-max font-sans">
              Inquire About Acquisition
            </button>
            <div className="flex items-center gap-6 pt-4 font-sans">
              <span className="text-[10px] uppercase tracking-widest text-[var(--color-on-surface-variant)]">
                Share Exhibit
              </span>
              <div className="flex gap-4">
                <Link href="#" className="material-symbols-outlined text-[var(--color-primary)] hover:text-[var(--color-tertiary)] transition-all">share</Link>
                <Link href="#" className="material-symbols-outlined text-[var(--color-primary)] hover:text-[var(--color-tertiary)] transition-all">photo_camera</Link>
                <Link href="#" className="material-symbols-outlined text-[var(--color-primary)] hover:text-[var(--color-tertiary)] transition-all">push_pin</Link>
                <Link href="#" className="material-symbols-outlined text-[var(--color-primary)] hover:text-[var(--color-tertiary)] transition-all">alternate_email</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curator's Note / Secondary Section */}
      <section className="bg-[var(--color-surface-container-low)] py-24 px-8 md:px-16 mt-32 max-w-[100vw] -mx-8 md:-mx-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl font-serif tracking-tight">Technical Execution</h2>
            <p className="text-[var(--color-on-surface-variant)] leading-relaxed italic border-l-2 border-[var(--color-tertiary)] pl-6">
              "The texture is achieved through thirty-two layers of thin glazing followed by a final, aggressive application of charcoal dust and raw pigment, fixed with a bespoke resin."
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="aspect-square bg-[var(--color-surface)]">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBS2-5pFNMDb7jt2BceguiOe8ispMf7qfh7zpitlarDnrq_egnhf0ADzAcuK74SiPOy38QU3x54fj1xZM5alvtocAtaHj7o5s2lmcOji-YGf793e4S24g4hcVhlY8LET9ioLNsyBkqNf_38NtORevEOIRwr0tzTXkGh72yDn7pWYpyDL86oWhueoRB1V8M2jivR4U54MHfcR0i6RlnVXAhkNMv2988Erl5-YxvJFbtdNkt363Epw2CwlO77Xft4Ib3jKMBNYUxysU8" alt="Texture 1" />
              </div>
              <div className="aspect-square bg-[var(--color-surface)]">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTY4JF7vTBM5qdK2SFDluAHeYDl8C_OlMlcPTxINtzVKWkJn-trEKCxq-PWmAdICYs9PI6Q8ylUnwB47mTUMlhdKGW4jI_B3xQMaO2nvnZDc3hdAPy-2rTa7Up7sECnyAsOvduVA2TnkwNa-MyHdzUq4bKZg6BZXIixli0yiahY8xNLRc_RzYS6s8-IV_qqq-Ub5SU_sYID-_7eu7NCENrHDpZCCFMamljGRO3vxQz2r0bQ-5W2C7P_2Xb4fyXZ11Ax--CwAc5wIQ" alt="Texture 2" />
              </div>
              <div className="aspect-square bg-[var(--color-surface)]">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfgttvyvSrvTQC7wrGi-Hir4sWFpSDCE1btZhdOXvaPhFfILeYNGiT16RyRk-ZpZhJYDaDYtOLvACBEnfhJITfHuot6bvVfEV09KrdQmVdG7XjDxC9wIKLBodzosTL5wO4fH_FR1h6tbo8jLHCx10DaXCpZxl_8WBxL3IBqctPEssgWGr2-RK3FrkmbCG_GyzXtt5jqCh_mL9fGK-z7mAPkgJohIhBxHIHB35_bN-YSNEhuBV4m_dDZVGTFCrhlE3QAdYNl5F2lFc" alt="Texture 3" />
              </div>
            </div>
          </div>
          
          <div className="bg-[var(--color-surface-container)] p-12">
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-[var(--color-on-surface-variant)] mb-6">Related Work</p>
            <div className="space-y-8">
              <Link href="/artwork/1" className="flex gap-6 items-center group cursor-pointer">
                <div className="w-20 h-20 bg-[var(--color-surface-dim)]">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAwETnsEC2uOmJjdaYwJLIn1XLY2r_4dCnYXxwTFB8nzBsTylL1v0jtXLwG3aoJlF3KGlYkuEW_c2RZDk5SLYg3zPNiPVKB-kFzwJKK3lLDEgDhnzXik9QVz8IL4SM4NgJletEWC_sfHR9RH83sixCvq2fG3o6lj4-0nA73xBwq6mzQYT9QNgpc_q_pQHSlAt0x7DvR13p2wBx0PelxqEm5yqstkYjtleX34Ew_kHU-66sRovNUPmn_0qV0SSAhYarXX41ckuzQws" alt="Related" />
                </div>
                <div>
                  <h4 className="text-sm font-serif group-hover:text-[var(--color-tertiary)] transition-colors">Shadow of the Peak</h4>
                  <p className="text-xs text-[var(--color-on-surface-variant)] font-sans">Solstice Series No. 398</p>
                </div>
              </Link>

              <Link href="/artwork/2" className="flex gap-6 items-center group cursor-pointer">
                <div className="w-20 h-20 bg-[var(--color-surface-dim)]">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAGqqzjZhVCNwNDqJZ62Fbr7i8r4nhPsqsEayRbMi0Aqn_qR4XPW6wxZdoVRM9B9IOmZwlwjPhB_EE85zCmaqqPqErqXzqN1pUQX16umMoUgzQ5CPnF-77yKoU9yh6tl6dQTAyKZ_RYm_KioJTWa947i0rST14kXWAwxzKMlIQf96R5tRYOVwiF_-CRkWMMw6ACu5z7FZZ6Y0IG5GmEtw2NeG0qBeTk-ZY10g9Oj3BcE3jXsISPeRPrHdVtcEi6ujo45FgoXef7Hg" alt="Related" />
                </div>
                <div>
                  <h4 className="text-sm font-serif group-hover:text-[var(--color-tertiary)] transition-colors">The First Light</h4>
                  <p className="text-xs text-[var(--color-on-surface-variant)] font-sans">Solstice Series No. 405</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
