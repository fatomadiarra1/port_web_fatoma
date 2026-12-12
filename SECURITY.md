# Politique de sécurité

## Signaler une vulnérabilité
Utilisez l'onglet **Security > Report a vulnerability** du dépôt GitHub (signalement privé). Ne publiez pas de détails avant correction.

## Rotation des secrets (exposition accidentelle)
1. Révoquer immédiatement la clé (Resend, etc.) depuis le tableau de bord du fournisseur.
2. Générer une nouvelle clé et la saisir dans Vercel (Production/Preview séparément), puis redéployer.
3. Supprimer le secret de l'historique Git (`git filter-repo`) et forcer le push ; considérer l'ancien secret comme compromis.
4. Consulter les journaux du fournisseur pour détecter un usage anormal.
5. Documenter l'incident et corriger la cause.
