-- Menelki : table des commandes (à exécuter une fois dans Supabase > SQL Editor)

create table if not exists public.orders (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  prenom       text not null,
  telephone    text not null,
  ville        text not null,
  repere       text not null,
  piece        text not null,
  taille       text,
  prix_fcfa    integer,
  paiement     text not null default 'livraison',
  statut       text not null default 'nouvelle',
  code_parrainage text
);

-- Sécurité : le public peut seulement AJOUTER une commande, jamais lire ni modifier.
alter table public.orders enable row level security;

drop policy if exists "orders_insert_public" on public.orders;
create policy "orders_insert_public" on public.orders
  for insert to anon
  with check (
    statut = 'nouvelle'
    and paiement in ('livraison')
    and char_length(prenom)    between 1 and 60
    and char_length(telephone) between 8 and 20
    and char_length(ville)     between 1 and 60
    and char_length(repere)    between 1 and 160
    and char_length(piece)     between 1 and 80
  );

grant insert on public.orders to anon;

-- Tu lis et gères les commandes depuis le tableau de bord Supabase (Table Editor),
-- connecté à ton compte. Aucune politique de lecture n'est ouverte au public.
-- Statuts à utiliser : nouvelle, confirmée, payée, expédiée, livrée, refusée, annulée.
