# Tableau de bord CRYPTOVIZ

# 🟦 1. **Évolution du prix dans le temps (Price Time Series)**

---

### 🎯 Objectif :

Montrer la dynamique du prix d’une ou plusieurs cryptomonnaies (ex : BTC/USD, ETH/USD) pour détecter les tendances.

### 📈 Type de graphique :

- **Line chart** (prix moyen)
- ou **Candlestick chart (OHLC)** pour une vue trading plus fine

### 🧩 Données :

- Kraken endpoint : `/0/public/OHLC?pair=BTCUSD`
- Fréquence : 1 min, 5 min, 1h

### 📊 Champs :

| Champ | Signification |
| --- | --- |
| time | timestamp du point de mesure |
| open | prix d’ouverture |
| high | prix maximum |
| low | prix minimum |
| close | prix de clôture |
| volume | volume échangé sur la période |

### 🧮 Calculs :

- Moving averages (SMA, EMA) pour lisser le signal
- Variation (%) = ((close - open)/open) × 100
- Delta par période pour détecter les tendances

---

## 🟦 2. **Volume de trading par unité de temps**

### 🎯 Objectif :

Observer les périodes de forte activité du marché.

### 📈 Type de graphique :

- **Bar chart** ou **Area chart** sur le temps

### 🧩 Données :

- Kraken endpoint : `/0/public/Trades?pair=BTCUSD`

### 📊 Champs :

| Champ | Signification |
| --- | --- |
| time | timestamp du trade |
| price | prix du trade |
| volume | volume de la transaction |

### 🧮 Calculs :

- Regrouper par minute ou heure
- `volume_total = somme(volume)`
- Afficher un histogramme temporel

---

## 🟦 3. **Volatilité dans le temps**

### 🎯 Objectif :

Mesurer l’instabilité du marché (haute volatilité = risque ou opportunité).

### 📈 Type de graphique :

- **Line chart** ou **Area chart**

### 🧩 Données :

- Dérivée des données OHLC

### 📊 Champs :

| Champ | Signification |
| --- | --- |
| close | prix de clôture |
| time | timestamp |

### 🧮 Calculs :

- Fenêtre glissante : 30 min ou 1h
- `σ(t) = std(close[t-n:t])`
- Afficher la volatilité σ(t) sur le temps

---

## 🟦 4. **Profondeur du carnet d’ordres (Order Book Depth Chart)**

### 🎯 Objectif :

Visualiser la liquidité du marché (quantité d’ordres d’achat et de vente à chaque prix).

### 📈 Type de graphique :

- **Depth chart** (deux courbes cumulées : “Bids” vs “Asks”)

### 🧩 Données :

- Kraken endpoint : `/0/public/Depth?pair=BTCUSD`

### 📊 Champs :

| Champ | Signification |
| --- | --- |
| price | niveau de prix |
| volume | quantité d’actifs à ce prix |
| side | bid (achat) / ask (vente) |

### 🧮 Calculs :

- Trier prix croissant/décroissant
- Cumul du volume pour chaque côté
- Représenter deux courbes : cumulés bids / cumulés asks

---

## 🟦 5. **Comparaison multi-cryptos (Market Overview)**

### 🎯 Objectif :

Comparer les évolutions simultanées de plusieurs cryptos (BTC, ETH, XRP, DOGE…).

### 📈 Type de graphique :

- **Multi-line chart**

### 🧩 Données :

- Kraken endpoint : `/0/public/Ticker?pair=BTCUSD,ETHUSD,XRPUSD,...`

### 📊 Champs :

| Champ | Signification |
| --- | --- |
| pair | paire crypto |
| last | dernier prix |
| time | timestamp du relevé |

### 🧮 Calculs :

- Normaliser les prix (ex : base 100) pour comparaison visuelle
- Calculer variation relative par crypto

---

## 🟦 6. **Corrélation entre cryptos**

### 🎯 Objectif :

Mesurer si deux cryptos évoluent de façon liée.

### 📈 Type de graphique :

- **Heatmap** de corrélation

### 🧩 Données :

- Séries temporelles des prix de plusieurs cryptos

### 📊 Champs :

| Champ | Signification |
| --- | --- |
| time | timestamp |
| close_BTC | prix de clôture BTC |
| close_ETH | prix de clôture ETH |
| close_XRP | prix de clôture XRP |

### 🧮 Calculs :

- Matrice de corrélation de Pearson sur des fenêtres temporelles
- Afficher matrice symétrique colorée (corrélation forte = rouge / faible = bleu)

---

## 🟦 7. **Distribution des variations de prix**

### 🎯 Objectif :

Visualiser la répartition des rendements (hausse/baisse) pour estimer le risque.

### 📈 Type de graphique :

- **Histogramme** ou **Kernel Density Estimation**

### 🧩 Données :

- Dérivée de la série de prix

### 📊 Champs :

| Champ | Signification |
| --- | --- |
| ΔP% | variation relative entre t et t-1 |

---

## 🟦 8. **Indice du marché global (Market Sentiment Proxy)**

### 🎯 Objectif :

Créer un indicateur global du marché (indice moyen pondéré des variations de cryptos).

### 📈 Type de graphique :

- **Gauge (jauge)** ou **Sparkline + KPI**

### 🧩 Données :

- Ticker de plusieurs cryptos

### 📊 Champs :

| Champ | Signification |
| --- | --- |
| pair | paire crypto |
| close | dernier prix |
| weight | pondération (par volume) |

### 🧮 Calculs :

Indice = somme(weight × variation %)

Valeur normalisée de -100 à +100 (baisse / hausse du marché)

---

## 🟦 9. **Volume vs Prix (Scatter Plot)**

### 🎯 Objectif :

Voir la relation entre variation de prix et volume échangé (impact trading).

### 📈 Type de graphique :

- **Scatter plot** (bulle)

### 🧩 Données :

- Combinaison des données de prix et volume

### 📊 Champs :

| Champ | Signification |
| --- | --- |
| ΔP% | variation du prix |
| volume | volume total |
| time | timestamp |

### 🧮 Calculs :

Chaque point = 1 période (ex : 1h)

Option : taille ou couleur selon la volatilité

---

## 🟦 10. **Heatmap horaire / journalière d’activité**

### 🎯 Objectif :

Visualiser les moments les plus actifs (jour/heure).

### 📈 Type de graphique :

- **Heatmap (calendar style)**

### 🧩 Données :

- Dérivée des volumes horaires

### 📊 Champs :

| Champ | Signification |
| --- | --- |
| jour | Lundi, Mardi… |
| heure | 0h–23h |
| volume | volume échangé moyen |

### 🧮 Calculs :

Agrégation par heure et jour de la semaine

---

## 🟦 11. **Indice de dominance par crypto**

### 🎯 Objectif :

Voir quelles cryptos dominent le marché (en volume ou capitalisation).

### 📈 Type de graphique :

- **Pie chart** ou **Stacked area chart**

### 🧩 Données :

- Ticker data (volume par paire)

### 📊 Champs :

| Champ | Signification |
| --- | --- |
| pair | crypto |
| volume | volume échangé |

### 🧮 Calculs :

Pourcentage de chaque crypto sur le total des volumes

---

## 🟦 12. **Prévision du prix (Forecasting)**

### 🎯 Objectif :

Projeter l’évolution probable du prix dans un futur proche.

### 📈 Type de graphique :

- **Line chart avec extension en pointillés (forecast zone)**

### 🧩 Données :

- Historique OHLC

### 📊 Champs :

| Champ | Signification |
| --- | --- |
| time | timestamp |
| close | prix de clôture |

### 🧮 Calculs :

- Modèle ARIMA, Prophet ou LSTM
- Générer 24h de prévision + intervalle de confiance
- Superposer la courbe réelle et prédite