## Questions Techniques : 

### Bases

- **Qu’est-ce que React ?**
- **Expliquer comment fonctionnent `useState` et `useEffect` ?**
- **C’est quoi le DOM ?**

---

## Exercices Techniques : 

### 1) Fonction TypeScript ( → Aller dans le fichier : ./src/exercice_TS/test.ts)

### 2) Tailwind ( → Aller dans le fichier : ./index.html)

- **Reproduire le design donné dans index.html**
- **Peux-tu implémenter l’état `hover`, et expliquer l’état `focus` avec Tailwind ?**
- **Comment appliques-tu des styles responsive avec Tailwind ?**

---

### 3) Redux ( → Aller dans le fichier : ./src/redux_rtk_query/rtk_redux.tsx)

- **À quoi sert Redux ? Dans quels cas l’utiliser ?**
  - Que fait cette slice si on enchaîne `login("Alice")` puis `logout()` ?
    - Expliquer l’état final.
  - Rédiger les fonctions lignes 28 et 32.

---

### 4) RTK (Redux Toolkit) ( → Rester dans le fichier : ./src/redux_rtk_query/rtk_redux.tsx)

- **Dans ce composant RTK Query, comment gères-tu les 3 états de la requête avant d’afficher la liste des produits ?**

  1. **Chargement** : quand la requête est en cours.
  2. **Erreur** : quand la requête échoue.
  3. **Succès** : quand les données sont disponibles et affichées avec `data.map(...)`.