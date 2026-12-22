'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useLayoutEffect, useState } from 'react'
import { nicknameStore, progressStore, useHydrated } from '@/lib/storage'
import { Envelope } from './Envelope'

const CLOSE_MS = 760

export function Welcome() {
  const router = useRouter()
  const hydrated = useHydrated()
  const nickname = nicknameStore.use()
  const started = Object.values(progressStore.use()).some((p) => !p.finished)
  const [renaming, setRenaming] = useState(false)
  const [closing, setClosing] = useState(false)
  const [error, setError] = useState('')
  const returning = nickname !== '' && !renaming && !closing

  // Next keeps this page's state after navigation, so reopen the envelope on the way out.
  useLayoutEffect(
    () => () => {
      setClosing(false)
      setRenaming(false)
    },
    [],
  )

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (closing) return
    const name = String(
      new FormData(event.currentTarget).get('nickname') ?? '',
    ).trim()
    if (!name) {
      setError('Lagay ka muna ng nickname, kahit ano!')
      event.currentTarget.querySelector('input')?.focus()
      return
    }
    nicknameStore.set(name.slice(0, 20))
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      router.push('/papers')
      return
    }
    setClosing(true)
    setTimeout(() => router.push('/papers'), CLOSE_MS)
  }

  return (
    <Envelope
      closing={closing}
      data-welcome={!hydrated ? 'pending' : returning ? 'returning' : 'new'}
      // Hidden until localStorage is readable, so returning users never see the form flash.
      labelClassName={hydrated ? '' : '*:invisible'}
    >
      {returning ? (
        <>
          <h1 className="break-words">
            Uy, <span translate="no" className="env-name">{nickname}</span>! Welcome back.
          </h1>
          <div className="-mb-2 mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:mb-0 sm:mt-6 sm:justify-start">
            <Link
              href={started ? '/continue' : '/papers'}
              className="btn btn-primary w-full sm:w-auto"
            >
              Tara, ituloy natin
            </Link>
            <button
              type="button"
              className="text-link min-h-11"
              onClick={() => setRenaming(true)}
            >
              Palitan ang nickname
            </button>
          </div>
        </>
      ) : (
        <form onSubmit={submit} noValidate>
          <h1>
            <label htmlFor="nickname">
              Hi! Ako si Cody. <span className="block">What should I call you?</span>
            </label>
          </h1>
          <input
            id="nickname"
            name="nickname"
            className="env-line"
            maxLength={20}
            autoComplete="nickname"
            placeholder="Hal. Bea"
            defaultValue={nickname}
            aria-invalid={error !== ''}
            aria-describedby={error ? 'nickname-error' : undefined}
            onChange={() => setError('')}
          />
          <div className="env-note">
            {error && (
              <p
                id="nickname-error"
                role="alert"
                className="font-bold text-berry"
              >
                {error}
              </p>
            )}
          </div>
          <button type="submit" className="btn btn-primary w-full sm:w-auto">
            Tara, simulan natin
          </button>
        </form>
      )}
    </Envelope>
  )
}
