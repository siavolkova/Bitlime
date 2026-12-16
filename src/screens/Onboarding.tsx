import { Camera, Clock, FileText, IdCard, ShieldCheck, UserRound } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useStore } from '../lib/store'
import { Button, Card, CheckCircle, Field, TopBar, cx } from '../ui'

/* ---------- Sign up: short form, clear errors, social sign-in ---------- */
export function SignUp() {
  const { d } = useStore()
  const [mode, setMode] = useState<'email' | 'phone'>('email')
  const [v, setV] = useState('')
  const [pw, setPw] = useState('')
  const [tried, setTried] = useState(false)
  const valid = mode === 'email' ? /^\S+@\S+\.\S+$/.test(v) : /^\+?\d[\d\s]{7,}$/.test(v)
  const taken = v.trim().toLowerCase() === 'demo@bitlime.app'
  const err = !tried ? '' : !v ? `Enter your ${mode}` : !valid ? (mode === 'email' ? 'This doesn’t look like an email. Check for typos' : 'Enter the number with the country code') : taken ? 'This email already has an account. Log in instead' : pw.length < 8 ? '' : ''
  const pwErr = tried && pw.length < 8 ? 'At least 8 characters' : ''
  const submit = () => { setTried(true); if (valid && !taken && pw.length >= 8) d({ t: 'signup', email: v }) }

  return (
    <div className="flex h-full flex-col">
      <TopBar onBack={() => d({ t: 'pop' })} title="Registration" right={<span className="text-[13px] text-muted">1 of 2</span>} />
      <div className="flex-1 overflow-y-auto px-5 pb-8">
        <h1 className="mt-2 text-[26px] leading-tight font-semibold">Create your account</h1>
        <p className="mt-1 text-[14px] text-muted">Two steps: sign up now, verify later to unlock deposits.</p>
        <div className="mt-6 flex gap-1 rounded-full bg-surface p-1">
          {(['email', 'phone'] as const).map((m) => (
            <button key={m} onClick={() => { setMode(m); setV(''); setTried(false) }} className={cx('h-9 flex-1 rounded-full text-[14px] font-semibold capitalize', m === mode ? 'bg-elevated' : 'text-muted')}>{m}</button>
          ))}
        </div>
        <form className="mt-5 space-y-4" onSubmit={(e) => { e.preventDefault(); submit() }} noValidate>
          <Field label={mode === 'email' ? 'Email' : 'Phone number'} type={mode === 'email' ? 'email' : 'tel'} inputMode={mode === 'email' ? 'email' : 'tel'} placeholder={mode === 'email' ? 'name@example.com' : '+33 6 12 34 56 78'} value={v} onChange={(e) => setV(e.target.value)} error={err || undefined} autoComplete={mode === 'email' ? 'email' : 'tel'} />
          <Field label="Password" type="password" placeholder="At least 8 characters" value={pw} onChange={(e) => setPw(e.target.value)} error={pwErr || undefined} autoComplete="new-password" hint="Try demo@bitlime.app to see the ‘already registered’ error" />
          <Button block type="submit">Create account</Button>
        </form>
        <div className="my-6 flex items-center gap-3 text-[12px] text-faint"><span className="h-px flex-1 bg-line" />or continue with<span className="h-px flex-1 bg-line" /></div>
        <div className="grid grid-cols-3 gap-2">
          {['Google', 'Apple', 'Telegram'].map((p) => (
            <Button key={p} variant="secondary" size="md" onClick={() => d({ t: 'signup', email: `${p.toLowerCase()} account` })}>{p}</Button>
          ))}
        </div>
        <p className="mt-6 text-center text-[12px] leading-relaxed text-faint">By creating an account you agree to the Terms and Privacy Policy. This is a prototype: nothing is sent anywhere.</p>
      </div>
    </div>
  )
}

/* ---------- Verification: checklist up front, then a clear status ---------- */
export function VerifyIntro() {
  const { d } = useStore()
  const items = [
    { I: IdCard, t: 'Country and ID type', s: 'Passport, ID card or residence permit' },
    { I: Camera, t: 'Photo of the document', s: 'Both sides, no glare' },
    { I: UserRound, t: 'A quick selfie', s: 'To match you with the document' },
    { I: FileText, t: 'Your address', s: 'As in your bank statement' },
  ]
  return (
    <div className="flex h-full flex-col">
      <TopBar onBack={() => d({ t: 'pop' })} title="Verification" />
      <div className="flex-1 overflow-y-auto px-5 pb-8">
        <span className="mt-2 grid h-14 w-14 place-items-center rounded-2xl bg-lime text-bg"><ShieldCheck size={28} /></span>
        <h1 className="mt-4 text-[26px] leading-tight font-semibold">Verify your identity</h1>
        <p className="mt-1 text-[14px] text-muted">Required by EU rules before your first deposit. Takes about 3 minutes.</p>
        <h2 className="mt-6 text-[13px] font-semibold tracking-wide text-faint uppercase">What you’ll need</h2>
        <Card className="mt-2 divide-y divide-line/70 px-4">
          {items.map(({ I, t, s }) => (
            <div key={t} className="flex items-center gap-3 py-3.5"><span className="grid h-10 w-10 place-items-center rounded-full bg-elevated"><I size={18} /></span><div><div className="text-[15px] font-semibold">{t}</div><div className="text-[12px] text-muted">{s}</div></div></div>
          ))}
        </Card>
        <div className="mt-4 flex items-center gap-2 text-[13px] text-muted"><Clock size={15} /> Review usually takes a few minutes, sometimes up to 24 h.</div>
      </div>
      <div className="px-5 pb-10"><Button block onClick={() => d({ t: 'push', r: { name: 'verifyDoc' } })}>Start</Button></div>
    </div>
  )
}

export function VerifyDoc() {
  const { d } = useStore()
  const [country, setCountry] = useState('France')
  const [doc, setDoc] = useState<string | null>(null)
  return (
    <div className="flex h-full flex-col">
      <TopBar onBack={() => d({ t: 'pop' })} title="Document type" right={<span className="text-[13px] text-muted">1 of 4</span>} />
      <div className="flex-1 overflow-y-auto px-5 pb-8">
        <label className="mt-2 block">
          <span className="mb-2 block text-[13px] font-medium text-muted">Issuing country</span>
          <select value={country} onChange={(e) => setCountry(e.target.value)} className="h-14 w-full rounded-[14px] bg-surface px-4 text-[16px] text-ink outline-none">
            {['France', 'Germany', 'Spain', 'Italy', 'Netherlands', 'Portugal', 'Serbia'].map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <h2 className="mt-6 mb-2 text-[13px] font-medium text-muted">Document</h2>
        <div className="space-y-2" role="radiogroup">
          {['Passport', 'ID card', 'Residence permit', 'Driving licence'].map((t) => (
            <button key={t} role="radio" aria-checked={doc === t} onClick={() => setDoc(t)} className={cx('flex w-full items-center gap-3 rounded-2xl p-4 text-left transition', doc === t ? 'bg-elevated ring-1 ring-lime/50' : 'bg-surface')}>
              <span className="flex-1 text-[15px] font-semibold">{t}</span><CheckCircle on={doc === t} />
            </button>
          ))}
        </div>
      </div>
      <div className="px-5 pb-10"><Button block disabled={!doc} onClick={() => { d({ t: 'submitKyc' }); d({ t: 'push', r: { name: 'verifyReview' } }) }}>Continue</Button>
        <p className="mt-3 text-center text-[12px] text-faint">Prototype: photo, selfie and address steps are skipped.</p></div>
    </div>
  )
}

export function VerifyReview() {
  const { s, d } = useStore()
  useEffect(() => { const t = setTimeout(() => d({ t: 'approveKyc' }), 2600); return () => clearTimeout(t) }, [d])
  const ok = s.stage === 'verified'
  return (
    <div className="flex h-full flex-col px-5">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <span className={cx('grid h-20 w-20 place-items-center rounded-full transition', ok ? 'bg-lime text-bg' : 'bg-surface text-lime')}>
          {ok ? <ShieldCheck size={36} /> : <Clock size={34} className="animate-pulse" />}
        </span>
        <h1 className="mt-6 text-[26px] font-semibold">{ok ? 'You’re verified' : 'Documents under review'}</h1>
        <p className="mt-2 max-w-[280px] text-[14px] text-muted">{ok ? 'Deposits are unlocked. Your first deposit is one step away.' : 'Usually a few minutes. We’ll notify you, so you can close the app.'}</p>
      </div>
      <div className="space-y-2 pb-10">
        {ok && <Button block onClick={() => { d({ t: 'reset', r: { name: 'home' } }); d({ t: 'push', r: { name: 'method' } }) }}>Make first deposit</Button>}
        <Button block variant="secondary" onClick={() => d({ t: 'reset', r: { name: 'home' } })}>Back to Main</Button>
      </div>
    </div>
  )
}
