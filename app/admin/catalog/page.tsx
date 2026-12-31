import { outcomesFor } from "@/lib/data/assignments";
import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { sql } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth/session";
import { rows, pageLabels, pageCopy, type Entry } from "@/lib/cms/store";
import { status, endpoints } from "@/lib/cms/provider";
import { roles } from "@/lib/data/agents";
import { save } from "./actions";
import { QueryBox } from "@/components/toolkit/QueryBox";
import "./cms.css";
type Params = Record<string, string | undefined>;
const divisions = [
  "Strategy",
  "Market Research",
  "Product",
  "Marketing",
  "Content",
  "Sales",
  "Operations & Customers",
  "Finance",
];
function Field({
  label,
  name,
  value,
  lines = 0,
  optional = false,
}: {
  label: string;
  name: string;
  value?: string;
  lines?: number;
  optional?: boolean;
}) {
  return (
    <label>
      {label}
      {lines ? (
        <textarea
          name={name}
          defaultValue={value}
          rows={lines}
          required={!optional}
        />
      ) : (
        <input name={name} defaultValue={value} required={!optional} />
      )}
    </label>
  );
}
async function Detail({ slug }: { slug: string }) {
  const record =
    slug === "new"
      ? null
      : ((
          await rows<Entry>(sql`select * from ns_catalog where slug=${slug}`)
        )[0] ?? notFound());
  const a = record?.data;
  const isAgent = !record || record.kind === "agent";
  return (
    <form action={save} className="studio-panel">
      <input type="hidden" name="revision" value={record?.revision || 0} />
      <h2>{a?.name || "Agen baru"}</h2>
      <div className="studio-two">
        <Field name="name" label="Nama" value={a?.name} />
        <label>
          Slug permanen
          <input
            name="slug"
            defaultValue={a?.slug}
            readOnly={!!a}
            pattern={a ? undefined : "[a-z0-9][a-z0-9\\-]*"}
            required
          />
        </label>
        <label>
          Kategori
          <select name="category" defaultValue={a?.category}>
            {roles.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
        {isAgent && (
          <>
            <label>
              Divisi OPC
              <select name="division" defaultValue={a?.opc?.division || ""}>
                <option value="">Di luar OPC</option>
                {divisions.map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </select>
            </label>
            <label>
              Track OPC
              <select name="track" defaultValue={a?.opc?.track || ""}>
                <option value="">Bersama</option>
                <option>A</option>
                <option>B</option>
              </select>
            </label>
          </>
        )}
      </div>
      <Field name="summary" label="Deskripsi" lines={2} value={a?.summary} />
      <Field name="opening" label="Pertanyaan pembuka" value={a?.opening} />
      <div className="studio-two">
        {[0, 1].map((i) => (
          <div key={i}>
            <Field
              name={"focus" + i}
              label={"Pilihan " + (i + 1)}
              value={a?.paths[i].focus}
            />
            <Field
              name={"question" + i}
              label="Pertanyaan lanjutan"
              value={a?.paths[i].question}
              lines={3}
            />
          </div>
        ))}
      </div>
      <Field
        name="workflow"
        label="Instruksi kerja"
        lines={5}
        value={a?.workflow}
      />
      <details className="studio-goals">
        <summary>Sasaran per tingkat bantuan</summary>
        <p>
          Sesuaikan instruksi dan hasil yang ingin dicapai. Kosongkan untuk
          memakai sasaran bawaan. Maksimal 420 karakter per kolom.
        </p>
        {["Dasar", "Menengah", "Ahli"].map((level, i) => (
          <div className="studio-two" key={level}>
            {(["id", "en"] as const).map((locale) => (
              <label key={locale}>
                {level} · {locale.toUpperCase()}
                <textarea
                  name={"goal-" + locale + "-" + i}
                  maxLength={420}
                  rows={3}
                  defaultValue={a?.goals?.[locale]?.[i]}
                  placeholder={
                    a
                      ? outcomesFor({ ...a, goals: undefined }, locale)[i]
                      : "Gunakan bawaan"
                  }
                />
              </label>
            ))}
          </div>
        ))}
      </details>
      <Field
        name="example"
        label="Contoh jawaban"
        lines={2}
        value={a?.example}
      />
      <Field name="result" label="Contoh hasil" lines={2} value={a?.result} />
      <Field
        name="keywords"
        label="Kata kunci pencarian"
        lines={2}
        optional
        value={record?.keywords}
      />
      <label>
        <input
          name="published"
          type="checkbox"
          defaultChecked={record?.published}
        />{" "}
        Terbitkan ke publik
      </label>
      {isAgent && (
        <label>
          <input
            name="featured"
            type="checkbox"
            defaultChecked={record?.featured}
          />{" "}
          Unggulan di beranda (empat teratas)
        </label>
      )}
      <button>Simpan agen</button>{" "}
      <Link href="/admin/catalog">Kembali ke daftar</Link>
    </form>
  );
}
async function Config() {
  const cfg = await status();
  return (
    <form action={save} className="studio-panel" autoComplete="off">
      <input type="hidden" name="tab" value="ai" />
      <h2>Koneksi AI</h2>
      <p>
        {cfg.connected ? "Token tersimpan" : "Belum ada token"} · {cfg.used}{" "}
        dari {cfg.daily} permintaan hari ini
      </p>
      <p>
        Pakai API yang kompatibel dengan OpenAI Chat Completions. Simpan token
        khusus untuk situs ini. Biaya mengikuti akun penyedia. Token yang sudah
        disimpan tidak ditampilkan kembali.
      </p>
      <label>
        Base URL
        <select name="endpoint" defaultValue={cfg.endpoint}>
          {endpoints.map((e) => (
            <option key={e}>{e}</option>
          ))}
        </select>
      </label>
      <div className="studio-two">
        <Field name="model" label="ID model" value={cfg.model} />
        <label>
          Batas permintaan per hari
          <input
            type="number"
            name="daily"
            min={1}
            max={1000}
            required
            defaultValue={cfg.daily}
          />
        </label>
      </div>
      <label>
        API token
        <input
          name="token"
          type="password"
          autoComplete="new-password"
          placeholder={
            cfg.connected
              ? "Kosongkan untuk mempertahankan token"
              : "Masukkan token penyedia"
          }
        />
      </label>
      <p>
        Ganti token saat mengganti penyedia. Setiap pengunjung dibatasi 10
        permintaan per alamat IP per hari. Permintaan yang gagal juga dihitung.
      </p>
      <label>
        <input type="checkbox" name="overview" defaultChecked={cfg.overview} />{" "}
        Aktifkan pratinjau AI di semua agen
      </label>
      <label>
        <input type="checkbox" name="search" defaultChecked={cfg.search} />{" "}
        Aktifkan interpretasi AI untuk Text to SQL
      </label>
      <label>
        <input
          type="checkbox"
          name="editorial"
          defaultChecked={cfg.editorial}
        />{" "}
        Aktifkan asisten AI untuk editor blog
      </label>
      <label>
        <input type="checkbox" name="clear" /> Hapus token dan matikan semua
        fitur AI
      </label>
      <button>Simpan pengaturan AI</button>
    </form>
  );
}
async function Pages() {
  const copy = await pageCopy();
  return (
    <form action={save} className="studio-panel">
      <input type="hidden" name="tab" value="pages" />
      <h2>Konten halaman</h2>
      {[
        "Beranda dan tombol",
        "Panduan dan contoh",
        "FAQ",
        "Judul dan pengantar halaman",
        "SEO",
      ].map((label, i) => (
        <details key={label} className="my-5">
          <summary className="cursor-pointer font-bold">{label}</summary>
          {Object.entries(copy)
            .filter(
              ([k]) =>
                i ===
                (/^(question|answer|faq|find)/.test(k)
                  ? 2
                  : /^(step|how|demo|tryAgent)/.test(k)
                    ? 1
                    : /^home/.test(k)
                      ? 4
                      : /^(jobs|jobIntro|opc|blog|library|catalogIntro|search)/.test(
                            k,
                          )
                        ? 3
                        : 0),
            )
            .map(([k, v]) => (
              <Field
                key={k}
                name={k}
                value={v}
                label={pageLabels[k]}
                lines={v.length > 70 ? 3 : 0}
              />
            ))}
        </details>
      ))}
      <button>Simpan halaman</button>
    </form>
  );
}
async function Directory({ params: p }: { params: Params }) {
  const q = String(p.q || "")
    .trim()
    .slice(0, 120);
  const group = p.group || "agent";
  const page = Math.min(500, Math.max(1, Math.floor(Number(p.page) || 1)));
  const condition =
    group === "opc"
      ? sql`data->'opc'->>'division' is not null`
      : group === "job"
        ? sql`kind in ('job','custom')`
        : sql`kind='agent'`;
  const items = await rows<{
    slug: string;
    name: string;
    category: string;
    published: boolean;
    total: number;
  }>(
    sql`select slug,data->>'name' as name,data->>'category' as category,published,count(*) over()::int as total from ns_catalog where ${condition} and strpos(lower(concat_ws(' ',slug,data->>'name',data->>'category',keywords,data->'opc'->>'division')),${q.toLowerCase()})>0 order by position,slug limit 25 offset ${(page - 1) * 25}`,
  );
  const total = items[0]?.total || 0;
  const url = (n: number) =>
    "/admin/catalog?" + new URLSearchParams({ q, group, page: String(n) });
  return (
    <section className="studio-panel">
      <nav>
        {[
          ["agent", "Agen"],
          ["job", "Profesi"],
          ["opc", "Skill OPC"],
        ].map(([k, v]) => (
          <Link
            key={k}
            aria-current={group === k}
            href={"/admin/catalog?group=" + k}
          >
            {v}
          </Link>
        ))}
        <Link href="/admin/catalog?edit=new">+ Agen baru</Link>
      </nav>
      <form className="studio-filter">
        <input type="hidden" name="group" value={group} />
        <input
          name="q"
          placeholder="Nama, kategori, atau kode"
          defaultValue={q}
        />
        <button>Cari</button>
      </form>
      <p>
        {total.toLocaleString("id-ID")} hasil · Halaman {page}
      </p>
      {items.map((item) => (
        <Link
          className="studio-row"
          href={"/admin/catalog?edit=" + item.slug}
          key={item.slug}
        >
          <span>
            {item.name}
            <small>
              {item.category} · {item.slug}
            </small>
          </span>
          <strong>{item.published ? "Terbit" : "Draf"} ↗</strong>
        </Link>
      ))}
      <nav>
        {page > 1 && <Link href={url(page - 1)}>← Sebelumnya</Link>}
        {total > page * 25 && <Link href={url(page + 1)}>Berikutnya →</Link>}
      </nav>
    </section>
  );
}
export default async function CatalogAdmin({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "SUPERADMIN") notFound();
  const p = await searchParams;
  return (
    <div className="studio">
      <h1>NewSystem CMS</h1>
      <nav>
        {[
          ["catalog", "Katalog"],
          ["pages", "Halaman"],
          ["search", "Text to SQL"],
          ["ai", "Token AI"],
        ].map(([k, v]) => (
          <Link
            aria-current={(p.tab || "catalog") === k}
            key={k}
            href={"/admin/catalog?tab=" + k}
          >
            {v}
          </Link>
        ))}
        <Link href="/admin/posts">Blog ↗</Link>
      </nav>
      {p.saved && <p role="status">Perubahan tersimpan.</p>}
      {p.error && (
        <p role="alert">
          Periksa kolom, slug, atau token. Jika data sudah berubah, muat ulang
          halaman sebelum mencoba kembali.
        </p>
      )}
      {p.tab === "ai" ? (
        <Config />
      ) : p.tab === "pages" ? (
        <Pages />
      ) : p.tab === "search" ? (
        <section className="studio-panel ns">
          <QueryBox admin ai={(await status()).search} />
        </section>
      ) : p.edit ? (
        <Detail slug={p.edit} />
      ) : (
        <Directory params={p} />
      )}
    </div>
  );
}
