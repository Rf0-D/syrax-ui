# Migrating from Syrax 0.1 to 0.2

Version 0.2 is backward compatible with the 0.1 public imports. The historical `SeverInfinityList` spelling is unchanged.

## Remove mandatory initialization

An absolute endpoint now works directly:

```tsx
<SeverInfinityList<Post>
  endpoint="https://api.example.com/posts/"
  item={(post) => <PostCard post={post} />}
/>
```

For relative endpoints, use an explicit `host`, optional shared `baseURL`, or the private `SYRAX_SERVER_BASE_URL` convention. Shared configuration and named hosts continue to work.

## Authentication

You can move `getAccessToken`, `getHeaders`, `onUnauthorized`, `onMissingAccessToken`, and `getErrorMessage` to an individual list. Providers are invoked only when needed; `getAccessToken` runs only with `access={true}`.

## Behavior changes

- Public requests without cache configuration use `no-store`.
- Tags or `revalidate` enable native public caching.
- Authenticated requests and `revalidate={0}` always use `no-store`; incompatible Next.js options are omitted.
- Absolute endpoints are accepted. Credentials are blocked when their origin is not configured by the selected manager.
- A custom `pageParam` is now also sent to the backend; 0.1 incorrectly sent `page`.
- A configured host with a subpath preserves that subpath when joining relative endpoints.

## Español

La API pública y los imports de 0.1 se mantienen. Ya no es obligatorio inicializar un manager: usa un endpoint absoluto directamente, o resuelve uno relativo con `host`, `baseURL` compartido o `SYRAX_SERVER_BASE_URL`. Las consultas autenticadas usan siempre `no-store`. `pageParam` ahora también controla la clave enviada al backend.
