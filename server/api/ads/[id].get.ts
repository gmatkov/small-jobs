import { serverSupabaseClient, serverSupabaseUser } from '#supabase/server';
import { z } from 'zod';

export default defineEventHandler(async (event) => {
  const user = await serverSupabaseUser(event);

  if (!user?.sub) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Za pregled oglasa potrebna je prijava.',
    });
  }

  const id = z.string().uuid().safeParse(getRouterParam(event, 'id'));
  if (!id.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Neispravna oznaka oglasa.',
    });
  }

  const supabase = await serverSupabaseClient(event);
  const { data: ad, error } = await supabase
    .from('ads')
    .select(
      'id, title, description, postal_code, location, price, status, contact_method, categories(name)',
    )
    .eq('id', id.data)
    .eq('user_id', user.sub)
    .maybeSingle();

  if (error) {
    console.error('Greška pri dohvaćanju oglasa:', error);
    throw createError({
      statusCode: 500,
      statusMessage: 'Nije moguće dohvatiti oglas.',
    });
  }

  if (!ad) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Oglas nije pronađen.',
    });
  }

  return { ad };
});
