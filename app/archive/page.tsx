"use client";
import Link from "next/link";
import Image from "next/image";

export default function Archive() {
  const exhibits = [
    {
      id: 1,
      title: "Stasis No. 12",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWL6SST03nDLKbPOVacMcP2Ys6CfwIGulAelqucD_JZbRkqQUck_xYcc6WTWafYHQviqkgugB8alefdwg9Y8KQL2ewcpPA55p3q04JHa7a2C20PZtEqMsiyXkfNJi7GWba3nVlJUDdp4bv1NhQ-dri_I1KajUQ3FsZ51dOa20YpIYvQQA_wtEziXz4Mi1QFQ9iTDvWt0WrOpGCq9XxkYrGVubM3lQ_pzuXcHmqfPHpn8Bb6XzReXxTGO5AOfcv-XHQ81Ink3ozy_I",
      medium: "Oil on Linen",
      year: "2024",
    },
    {
      id: 2,
      title: "Monolith Study",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-kHDBrzga5fBUPaDIwzWnv30Pd5DqKtIuZR0GgZRiE-TKJ_KMwHD4zy1OM77uhirTUb4EVT04pmgI75Pb5d-pr1-v4_oCzIsTZ1UsCW83mOa0_xzvXErDje2HzP_NW9p0CaPOoVbQYfCwk2emvnqAXSwxQqkMYDAFK01IcUVUJ7TRQTX9zyZawm6AwKAQgHdGlimA22Y5oTIjCjkXropLJmRKVICQnO907Kk93QoThkrUcEeI7Fn4XZvDEMgIc5_Wzv8PyYN7SWU",
      medium: "Sculptural Form",
      year: "2023",
    },
    {
      id: 3,
      title: "Neural Lattice",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCf7WkbCf0FchECKu5LnLXn9zYdjDjMfPRnI5-39GKOlyQdMcs5In8hEWNVNU4CmOPzYHmsASDKAdQusX3O9bHevs-eyNIrRKGq_A23p_bvqS3hK9sPD9spEZnMuPCGvV-KZtmDYDUv8zY0T4TxPKkBan2UvuJPPQ2CRQA8c9h-AmDZjpWO7Y8piMj-AKsoYYx6DcOPzJ6JGhLbfNptjujtTESXYhTcckzYot9u1-Zv-FtteRZU46jBtjLWmdHsK1F0bbziD4jty0g",
      medium: "Digital Archive",
      year: "2024",
    },
    {
      id: 4,
      title: "Tidal Horizon",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBP_vOcJrS6u7H4-8uYFiCFtDqY_Q1DiJJDWma4QYVxuXWl-iFlZAlwRWDIgr9RodV-xDobInri84_GfW2RgU4DCEIP4YX5YenZFJE6h5iUR2kj9O0udk_o8btAHUXu9tNUtc3tshQtLdKKUPanj0eR142tsxTOBdS_MFWd7KvG_X08T5WFqabAEgFfiNbTA4ZohfAyIhPVuwkSircp_FeZXkb3Po3LMwwLhtGnoCMvCujip2SteoyFJE5lKn9Xs7mgmeXF7uhVahg",
      medium: "Acrylic on Paper",
      year: "2022",
    },
    {
      id: 5,
      title: "Void Study VI",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxioSTytF4OSH0Kyhacf83M3xnbf3urJ124nvqp95oE3u7FfykZNiX26WOGF92x7nfSz7va53TVqwgJnXE9jj1zXg16q7aN5Gs_KCT68cW_t_u8kZR9QE27ABqpEM4Bh7_BPzSaINqtff9XYLAHwwoeTErq1B_urqIuVPWecDWjbCLK4RwiwP5nnWCrvv4-6Dsd-wmmOcBYtSk6YTwsDnEDm5I-s10uM4xSC_-sB8A2ijP8Prx-WgnxnaaQT2Ero7nUb97w1qH6Ik",
      medium: "Oil on Canvas",
      year: "2021",
    },
    {
      id: 6,
      title: "Fragment I",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDphuZ1WPnzSnVAM1v5lPa7rAOJZd8NpP-gCmqSAI7u7fS60X81glXklXeQyu-ku5FD9MHDau4jf3Q_k2ib5Tk9mZMHI8XJy-0xQw9pL2ujcefQDJ3xbr3UIQdlimIUw3Ls9JVo8BuaOQEdMKtYruom9Fa7reXcsHbyWSI6ol4DGyWU9_2mvBXiSQVkjEL4UdVz1F0UeS9nsfZkbVwNmkKKml7xrB4NRTdaBDqEjsh1BsphhHdC5fjQTT3UuGWDfaf2nFGhiWfKGcM",
      medium: "Cast Bronze",
      year: "2020",
    },
  ];

  return (
    <main className="pt-32 min-h-screen px-8 max-w-[1920px] mx-auto flex flex-col md:flex-row gap-12 w-full pb-24">
      {/* Sidebar Navigation / Filter */}
      <aside className="w-full md:w-64 flex-shrink-0 space-y-12">
        <div className="space-y-8">
          <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-on-surface-variant)] border-b border-[var(--color-outline-variant)]/20 pb-4">
            MEDIUM
          </h2>
          <ul className="space-y-4 text-sm tracking-wide">
            <li>
              <Link href="#" className="text-[var(--color-tertiary)] font-medium">All Works</Link>
            </li>
            <li>
              <Link href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-tertiary)] transition-colors">Oil on Canvas</Link>
            </li>
            <li>
              <Link href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-tertiary)] transition-colors">Acrylic Studies</Link>
            </li>
            <li>
              <Link href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-tertiary)] transition-colors">Sculptural Form</Link>
            </li>
            <li>
              <Link href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-tertiary)] transition-colors">Digital Archive</Link>
            </li>
          </ul>
        </div>
        
        <div className="space-y-8">
          <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-on-surface-variant)] border-b border-[var(--color-outline-variant)]/20 pb-4">
            YEAR
          </h2>
          <ul className="space-y-4 text-sm tracking-wide">
            <li><Link href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-tertiary)] transition-colors">2024 (Current)</Link></li>
            <li><Link href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-tertiary)] transition-colors">2023</Link></li>
            <li><Link href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-tertiary)] transition-colors">2022</Link></li>
            <li><Link href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-tertiary)] transition-colors">2021</Link></li>
            <li><Link href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-tertiary)] transition-colors">2020</Link></li>
          </ul>
        </div>

        <div className="space-y-8">
          <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-on-surface-variant)] border-b border-[var(--color-outline-variant)]/20 pb-4">
            STATUS
          </h2>
          <div className="space-y-4">
            <label className="flex items-center space-x-3 cursor-pointer group">
              <div className="w-4 h-4 border border-[var(--color-outline)] group-hover:border-[var(--color-tertiary)] transition-colors"></div>
              <span className="text-sm text-[var(--color-on-surface-variant)] uppercase tracking-tighter">Available</span>
            </label>
            <label className="flex items-center space-x-3 cursor-pointer group">
              <div className="w-4 h-4 border border-[var(--color-outline)] group-hover:border-[var(--color-tertiary)] transition-colors"></div>
              <span className="text-sm text-[var(--color-on-surface-variant)] uppercase tracking-tighter">Private Collection</span>
            </label>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <section className="flex-grow">
        {/* Search & Meta Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="w-full md:max-w-md">
            <div className="relative group">
              <input
                className="w-full bg-transparent border-b border-[var(--color-outline)] py-4 focus:outline-none focus:border-[var(--color-tertiary)] transition-all placeholder:text-stone-400 font-light text-xl italic font-serif"
                placeholder="Search archive by title or keyword..."
                type="text"
              />
              <span className="material-symbols-outlined absolute right-0 top-4 text-stone-400 group-focus-within:text-[var(--color-tertiary)]">search</span>
            </div>
          </div>
          <div className="text-[10px] tracking-[0.3em] uppercase text-[var(--color-on-surface-variant)] flex items-center gap-4">
            <span>Displaying 24 of 142 Exhibits</span>
            <span className="material-symbols-outlined text-sm">grid_view</span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {exhibits.map((item) => (
            <Link href={`/artwork/${item.id}`} key={item.id} className="group space-y-6 block">
              <div className="aspect-[4/5] bg-[var(--color-surface-container-low)] overflow-hidden">
                <img
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={item.image}
                />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-2xl font-light tracking-wide group-hover:text-[var(--color-tertiary)] transition-colors uppercase">
                  {item.title}
                </h3>
                <div className="flex justify-between items-center text-[11px] tracking-[0.15em] text-[var(--color-on-surface-variant)] uppercase font-sans">
                  <span>{item.medium}</span>
                  <span>{item.year}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-24 flex justify-center items-center gap-12 border-t border-[var(--color-outline-variant)]/10 pt-16 font-sans">
          <Link href="#" className="text-[10px] tracking-[0.2em] uppercase font-semibold text-stone-400 flex items-center gap-2 hover:text-[var(--color-tertiary)]">
            <span className="material-symbols-outlined text-sm">west</span> Previous
          </Link>
          <div className="flex gap-6 text-[10px] tracking-[0.2em] uppercase font-semibold">
            <span className="text-[var(--color-tertiary)] border-b border-[var(--color-tertiary)]">01</span>
            <span className="text-stone-400 hover:text-[var(--color-on-surface)] cursor-pointer">02</span>
            <span className="text-stone-400 hover:text-[var(--color-on-surface)] cursor-pointer">03</span>
          </div>
          <Link href="#" className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[var(--color-on-surface)] flex items-center gap-2 hover:text-[var(--color-tertiary)]">
            Next <span className="material-symbols-outlined text-sm">east</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
