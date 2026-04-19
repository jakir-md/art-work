import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="w-full flex-1 pt-24 md:pt-32">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-8 md:px-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Artist Studio"
            className="w-full h-full object-cover grayscale opacity-20"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhe-LFBdpFWa9xn6W9xLI5R9z4B0rf_fnJ05PANY-WQL1jZQsGER5cBLPtaTSPIbqrgE2Fc8Lj3RBM66eOsCLlRzaQHpyq5QOqCIUis5C_fVRENA5Vn_yB-w-vz2lAZOe_6VXVsJi81FQSviEyA-ir5WG01WL4fMdKcQCfzcoXeUCmwFozJbl0nIx0DGu3TWTJxnjwdENKFjctxPm6e1GNuIfkOzv6CEBsNRyamzbPuwRji6vO2NiyK6ogIXD6sCiI6159ajdMy1s"
          />
        </div>
        <div className="relative z-10 w-full max-w-7xl flex flex-col md:flex-row items-center gap-16 mx-auto">
          <div className="w-full md:w-1/2">
            <h1 className="font-serif text-5xl md:text-8xl leading-tight mb-8 tracking-tighter">
              Silence <span className="italic font-light">in</span> <br /> Structure.
            </h1>
            <p className="text-[var(--color-on-surface-variant)] max-w-md text-lg md:text-xl leading-relaxed mb-12">
              Exploring the intersection of architectural permanence and the fluid transience of organic form. A curated journey through monochromatic spatial studies.
            </p>
            <div className="flex items-center gap-8">
              <Link href="/archive" className="bg-[var(--color-primary)] text-[var(--color-on-primary)] px-10 py-4 font-sans text-sm tracking-widest uppercase hover:opacity-90 transition-opacity duration-300">
                View Collections
              </Link>
              <Link href="#" className="text-[var(--color-tertiary)] font-sans text-sm tracking-widest uppercase border-b border-[var(--color-primary)]/20 hover:border-[var(--color-primary)] transition-all duration-300 pb-1">
                The Process
              </Link>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex justify-start md:justify-end mt-12 md:mt-0">
            <div className="relative w-full max-w-md aspect-[3/4] bg-[var(--color-surface-container-low)] shadow-2xl">
              <img
                alt="Featured Artwork"
                className="w-full h-full object-cover filter contrast-125"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrxZr8YN8W9kr0jwdacA75eR2BgZtoVyMkYWfmbs7fdudZNS1vM4luNXPRaP7qcGXfKEqTksqjZ2gt_Lol0sBjpk7CWK2GIJ9h93DrgnMX4sQLDUWl3okM-iiEoeGsgdKp3eqy1glQIvxhwyOnVf_Hrz-BpeJCiAo1kKkLOq3dkMF-l2IeZMvNQmVAoX5VaAqGM9TaUegoF38qFIh0OJ6l7l8prcTbxvrv-9dGB2rdFbuvJKvP9rTkO0sDiTQz22G_3EM_2mLF1Vc"
              />
              <div className="absolute -bottom-8 -left-8 bg-[var(--color-surface-container-lowest)] p-6 hidden lg:block border shadow-xl">
                <span className="block font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-outline)] mb-2">Exhibition 04</span>
                <span className="block font-serif text-xl">Concrete Echoes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Works (Bento Grid) */}
      <section className="bg-[var(--color-surface)] py-32 px-8 md:px-16" id="featured-works">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <span className="text-[var(--color-tertiary)] font-sans text-xs tracking-[0.3em] uppercase block mb-4">Selected Portfolio</span>
              <h2 className="font-serif text-4xl md:text-6xl tracking-tight">Featured Works</h2>
            </div>
            <div className="text-[var(--color-on-surface-variant)] max-w-xs text-sm leading-relaxed">
              A collection of works examining the threshold between the digital construct and tactile reality.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Large Item */}
            <Link href="/artwork/1" className="md:col-span-8 group overflow-hidden bg-[var(--color-surface-container-low)] block">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  alt="Artwork 1"
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfNrG2iAHaTA3Zo4smlatOqXGV-7MSlLBL1bEkE6AO6O98MoL8eNizEkjoj_LcxL9LjiVdrqSKXh93knCb2WAFxBufkNUlKNH6ustS6mUOGehyQCgZtFUkibZY3reUM-HqAJB7MXDcYKE8YIpBF3dSbDFmg4qV33y-LMZv6Tc17Fsc9HTufDe-7Hn0GORl6j6xEOji4xk58ew6Kxh6__24FbUHd_GyQQ_fZ6C-GsG-zQElveAYYom-1em4UJWiELc4FC2QlH-BTFo"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-serif text-2xl mb-1">Monolith 01</h3>
                    <p className="text-[var(--color-on-surface-variant)] font-sans text-xs tracking-widest uppercase">Mixed Media on Linen, 2023</p>
                  </div>
                  <span className="material-symbols-outlined text-[var(--color-outline)] group-hover:text-[var(--color-tertiary)] transition-colors">arrow_outward</span>
                </div>
              </div>
            </Link>

            {/* Vertical Item */}
            <Link href="/artwork/2" className="md:col-span-4 group overflow-hidden bg-[var(--color-surface-container-low)] block">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  alt="Artwork 2"
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUSadoOFCC8YlFPPSDONtSIt1hz-_pHwKWa18NIKfoYfEnuH2VYJvhBogwmAb0fkSRkKOayemUcPPOwaWv8QGMFQIOyBlg0hMOBGRArWFoB-k2kCruPO1_jXoktNT1GOiWjL3CAgmbbWW89kp3SIsiIdwvlVksv3-Zmgkbh_tUO7poCjyFkj5u2UaUFYuuYxZQEkycqFuwB9T0yRtgaCiLg8fJeXZpqR1zOQgQrrbW25MOtFIW90Yu3_Va2wpY5nycADUKEkng6NY"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-serif text-xl mb-1">Vortex Study</h3>
                    <p className="text-[var(--color-on-surface-variant)] font-sans text-xs tracking-widest uppercase">Acrylic and Ash, 2024</p>
                  </div>
                  <span className="material-symbols-outlined text-[var(--color-outline)] group-hover:text-[var(--color-tertiary)] transition-colors">arrow_outward</span>
                </div>
              </div>
            </Link>

            {/* Three Columns Below */}
            <Link href="/artwork/3" className="md:col-span-4 group overflow-hidden bg-[var(--color-surface-container-low)] block">
              <div className="aspect-square overflow-hidden">
                <img
                  alt="Artwork 3"
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwdy3cQOaX3c_IZm0UVGAWd7_hAP2bfcxH5dJJN7ai0jlHAuF_lFqCgEAva_uv7V3H0in_Kx1CEQ1Qp0YrbQPBVPbdYwnhQv9kc1Fd2QsoSbcrfhTWHTDQk2zqktC0kkxQUzmW31R5CQ021mFg83sH1JexJLJNYz83fRfOEs1ZOpuu4Vp-KEh0C83U5Q-6y9BJrebpu-BhetQNMR-rOqlhp1uZgnyk5j_bkkalAIYcTGriLCVG3OCcVbDxoGPl5iYRz-iiLplR1Xk"
                />
              </div>
              <div className="p-8">
                <h3 className="font-serif text-xl mb-1">Brutalist Form</h3>
                <p className="text-[var(--color-on-surface-variant)] font-sans text-xs tracking-widest uppercase">Ceramic, 2023</p>
              </div>
            </Link>

            <Link href="/artwork/4" className="md:col-span-4 group overflow-hidden bg-[var(--color-surface-container-low)] block">
              <div className="aspect-square overflow-hidden">
                <img
                  alt="Artwork 4"
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsALlf6xO-OnnbBGg7dOPVLJ12NxjMMYSTulmEqFpj3rvA0Vfu4vvRvXZxfVJwBTG1MXe-tIxJQj-isQ2gEPN25MbCgFh2hfbb6erVyO5bSnQPLoWxIGEAINMWZai7YtwOXLLOgB9v_JVtCAihIpbIFC1oji5dBSHgDYVcXRGnYwkMKn7GXQ1MOMzMlTES7wX3MFjl1zyOVw3Y8IEAYMBfZVNQ7Pfr02HrD5nIezRDLPHyhIZl-JKozLoqyH8Dy_GUQGwj_IjoVAg"
                />
              </div>
              <div className="p-8">
                <h3 className="font-serif text-xl mb-1">Fragment III</h3>
                <p className="text-[var(--color-on-surface-variant)] font-sans text-xs tracking-widest uppercase">Photography Print, 2022</p>
              </div>
            </Link>

            <Link href="/artwork/5" className="md:col-span-4 group overflow-hidden bg-[var(--color-surface-container-low)] block">
              <div className="aspect-square overflow-hidden">
                <img
                  alt="Artwork 5"
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5IG0Ef4ITSp1U4eIef-kcPt_LiT3tunV1sZJfsRf6ft-atnKBZi3gaOnkyrR28YK7L-bQHQkFBD092hESuTyr5utscQ8MdqKQer2KGvMLe9KUxOB_2WVn9wCg3hWT1Ts9sXu6mnxgB1WrVrqtDBPzSepwW4IoH5321lILIBEor4RWDPi3PfNTCbUOYU0SUdXcrly4nZAFK10QfHMFiHse8Jtg83M9NoFSDoeRznxBAJzUIrU5Iut03NfFmXKwkLxPOsfYs6xZrO8"
                />
              </div>
              <div className="p-8">
                <h3 className="font-serif text-xl mb-1">The Horizon</h3>
                <p className="text-[var(--color-on-surface-variant)] font-sans text-xs tracking-widest uppercase">Sumi Ink on Paper, 2024</p>
              </div>
            </Link>
          </div>

          <div className="mt-24 text-center">
            <Link href="/archive" className="inline-block border border-[var(--color-outline)] text-[var(--color-on-surface)] px-12 py-5 font-sans text-xs tracking-[0.3em] uppercase hover:bg-[var(--color-on-surface)] hover:text-[var(--color-surface)] transition-all duration-300">
              Explore Full Archive
            </Link>
          </div>
        </div>
      </section>

      {/* Studio Section */}
      <section className="bg-[var(--color-surface-container-low)] py-32 px-8 md:px-16" id="studio">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-24">
          <div className="w-full lg:w-1/2">
            <img
              alt="Artist at Work"
              className="w-full aspect-[4/5] object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBP_VM7CRvyfNfnPs9jUC-kx1h5CtiT3A6pkRRdAwqFBPvtziFSGJWCl4rfeeQeyAp810smN24eBsnwRaYTuxGxXaDUl9Gx9IUZdrplUhnOtsWHDzs-6lXnYTkzkj-tDRZjfmUSfNgb5DeA2GF_yaZJk52taRHWGzifZNnFIkiqzBo5oAG3y0F7iJ0HVc3NxlormF37GIgzXOVsVkEnimAzS3DWifBaYE9cxwICfOyfY77xHjmpKdw4TbgDpMHFdQ748CBt9gqjpO8"
            />
          </div>
          <div className="w-full lg:w-1/2">
            <span className="text-[var(--color-tertiary)] font-sans text-xs tracking-[0.3em] uppercase block mb-6">The Studio</span>
            <h2 className="font-serif text-4xl md:text-6xl mb-10 leading-tight">Art is the residue of an obsession.</h2>
            <p className="text-[var(--color-on-surface-variant)] text-lg leading-relaxed mb-12">
              Located in the heart of the industrial district, The Monolith Studio is more than a workspace; it is a laboratory for spatial experiments. Here, the boundaries between architecture and fine art are tested through rigorous material studies.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="font-serif text-2xl text-[var(--color-tertiary)]">01</span>
                <div>
                  <h4 className="font-sans font-bold text-sm tracking-widest uppercase mb-1">Sustainable Practice</h4>
                  <p className="text-[var(--color-on-surface-variant)] text-sm">Utilizing reclaimed industrial materials and natural pigments.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="font-serif text-2xl text-[var(--color-tertiary)]">02</span>
                <div>
                  <h4 className="font-sans font-bold text-sm tracking-widest uppercase mb-1">Architectural Intent</h4>
                  <p className="text-[var(--color-on-surface-variant)] text-sm">Each piece is designed to interact with the volume of its environment.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 px-8 md:px-16 text-center bg-[var(--color-surface)]">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-5xl mb-8">Join the Private View</h2>
          <p className="text-[var(--color-on-surface-variant)] mb-12 text-lg">Receive occasional updates on new releases, upcoming exhibitions, and studio stories.</p>
          <form className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-grow w-full">
              <input
                className="w-full bg-transparent border-b border-[var(--color-outline)] py-4 font-sans text-xs tracking-[0.2em] uppercase focus:outline-none focus:border-[var(--color-tertiary)] transition-colors placeholder:text-[var(--color-outline-variant)]"
                placeholder="YOUR EMAIL ADDRESS"
                type="email"
              />
            </div>
            <button
              className="whitespace-nowrap bg-[var(--color-on-surface)] text-[var(--color-surface)] px-10 py-4 font-sans text-xs tracking-widest uppercase hover:opacity-80 transition-opacity w-full md:w-auto mt-6 md:mt-0"
              type="submit"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
