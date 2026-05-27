'use client';

import { motion } from 'framer-motion';
import { useFinanceStore } from '@/store/useFinanceStore';
import { formatRupiah } from '@/utils/format';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

export default function AccountsPage() {
  const { accounts, transactions, isPrivacyMode } = useFinanceStore();
  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  // Helper to get last 2 activities for an account
  const getLastActivities = (accountName: string) => {
    return transactions
      .filter(t => t.account === accountName)
      .slice(0, 2)
      .map(t => ({
        desc: t.desc,
        amount: t.type === 'income' ? `+ ${formatRupiah(t.amount, isPrivacyMode)}` : `- ${formatRupiah(t.amount, isPrivacyMode)}`,
        date: new Date(t.date).toLocaleDateString('id-ID'),
        type: t.type
      }));
  };

  return (
    <div className="p-6 md:p-10 xl:p-16 flex flex-col gap-10 max-w-[1200px] mx-auto w-full">
      {/* Header */}
      <motion.div
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <p className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-primary)] mb-1">Multi-Akun</p>
          <h1 className="text-[48px] leading-[1.2] tracking-[-0.02em] font-normal text-[var(--color-on-surface)] font-serif flex overflow-hidden flex-wrap">
            {"Akun Keuangan".split(' ').map((word, i) => (
              <motion.span
                key={i}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                className="mr-3"
              >
                {word}
              </motion.span>
            ))}
          </h1>
        </div>
        <button className="bg-[var(--color-primary-container)] text-[var(--color-on-primary-container)] font-medium py-3 px-6 rounded-lg shadow-soft shimmer-btn flex items-center gap-2 w-fit hover:-translate-y-0.5 transition-all">
          <span className="material-symbols-outlined">add</span>
          Tambah Akun
        </button>
      </motion.div>

      {/* Total Balance Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[var(--color-primary-container)]/10 dark:bg-[var(--color-primary-container)]/5 rounded-2xl p-8 border border-[var(--color-primary-container)]/30"
      >
        <span className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-primary)] mb-2 block">Total Saldo Semua Akun</span>
        <h2 className="text-4xl font-medium font-mono text-[var(--color-on-surface)]">
          Rp {formatRupiah(totalBalance, isPrivacyMode)}
        </h2>
        <p className="text-sm text-[var(--color-outline)] mt-2">{accounts.length} akun terhubung</p>
      </motion.div>

      {/* Account Cards */}
      <motion.section className="grid grid-cols-1 md:grid-cols-3 gap-6" initial="hidden" animate="show" variants={stagger}>
        {accounts.map((account, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            className="bg-[var(--color-surface-lowest)] rounded-xl p-6 shadow-soft border border-[var(--color-surface-variant)]/50 hover:-translate-y-0.5 hover:shadow-hover transition-all duration-300"
          >
            {/* Account Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--color-primary-container)]/20 text-[var(--color-primary)]">
                  <span className="material-symbols-outlined">
                    {account.type.toLowerCase().includes('bank') ? 'account_balance' : 
                     account.type.toLowerCase().includes('wallet') ? 'phone_android' : 'wallet'}
                  </span>
                </div>
                <div>
                  <h3 className="font-medium text-[var(--color-on-surface)]">{account.name}</h3>
                  <p className="text-xs text-[var(--color-outline)]">{account.type}</p>
                </div>
              </div>
              <button
                className="text-[var(--color-outline)] hover:text-[var(--color-on-surface)] p-1 rounded-full hover:bg-[var(--color-surface-container)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] outline-none"
                aria-label={`Opsi untuk akun ${account.name}`}
                title={`Opsi untuk akun ${account.name}`}
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">more_vert</span>
              </button>
            </div>

            {/* Balance */}
            <div className="mb-6">
              <span className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-outline)] block mb-1">Saldo</span>
              <h3 className="text-2xl font-medium font-mono text-[var(--color-on-surface)]">
                Rp {formatRupiah(account.balance, isPrivacyMode)}
              </h3>
            </div>

            {/* Recent Activity */}
            <div>
              <span className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-outline)] block mb-3">Aktivitas Terakhir</span>
              <div className="space-y-3">
                {getLastActivities(account.name).map((activity, j) => (
                  <div key={j} className="flex justify-between items-center text-sm">
                    <div>
                      <p className="text-[var(--color-on-surface)]">{activity.desc}</p>
                      <p className="text-xs text-[var(--color-outline)]">{activity.date}</p>
                    </div>
                    <span className={`font-mono text-sm ${
                      activity.type === 'income' ? 'text-[var(--color-primary)]' : 'text-[var(--color-on-surface)]'
                    }`}>
                      {activity.amount}
                    </span>
                  </div>
                ))}
                {getLastActivities(account.name).length === 0 && (
                  <p className="text-sm text-[var(--color-outline)]">Belum ada aktivitas</p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.section>
    </div>
  );
}
