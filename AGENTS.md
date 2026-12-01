<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
# Agent rules
- Business data (contact, destinations, completedToursPreview (tours in src/lib/tours.ts), testimonials) lives in src/lib/site.ts; components render honest empty states when arrays are empty — never invent tour/testimonial data.
- Each homepage section is its own file in src/components/site/; enquiry form submits via prefilled WhatsApp (no backend); scroll reveal via `.reveal` + useReveal hook.
- Scheduled group departures live only in `tours` in src/lib/tours.ts (optional rich fields: pricing, route, placesCovered, nightStay, cancellationPolicy, bookingContact; tour WhatsApp stays on the official number unless bookingContact.whatsappNumber is confirmed); homepage, /tours/$slug, WhatsApp text and SEO all derive from it via helpers, so a tour is defined once. `status` is authoritative (no date-based auto-completion); `hidden: true` removes a tour from Upcoming Tours displays while keeping its /tours/$slug page live as an archive.
- The homepage hero integrates confirmed departures through HeroTourCollection using src/lib/tours.ts helpers and the shared TourBookingDialog; the old automatic spotlight is not mounted, avoiding competing booking overlays.
- Closed departures use the explicit booking-closed tour status and the shared isBookable guard in both booking controls and submission, preserving itinerary access without implying sold-out inventory.
- Tour pricing uses an optional priceUnit with a person default; cards, detail pages and WhatsApp messages read it to keep adult-only fares consistent.

- Completed-tour albums live only in `tourAlbums` in src/lib/gallery.ts; /gallery (auto year→month grouping), /gallery/$slug, Recent Journeys and tour 'View Tour Memories' links derive from it; media fields are plain URLs so photos/videos can move to a CDN.
- Rural Camps and Picnic Point content lives only in src/lib/experiences.ts; both routes render the shared data-driven ExperiencePage (mood prop: calm/bright) which omits sections whose data is empty.
- Brand logo is a lovable-assets pointer (src/assets/adventure-holiday-logo.png.asset.json) used by Header and Footer; favicon is a separate square copy in public/.
- Private destination/place/package content lives only in src/lib/private-packages.ts, using destination labels from site.ts; both Odisha entry points share it, keeping private quotations separate from scheduled group departures.
- All private custom-plan entry points use PrivateQuoteDialog and the shared privateQuoteText helper, so requested duration and traveller details stay consistent in WhatsApp enquiries.
- Private scenic discovery records and photo licensing metadata use a browser-safe content module consumed by private-packages.ts; licensed photos use asset pointers and visible credits, separating tourism discovery from confirmed package availability.
- Private destination routes use a path layout with index, place and package leaves plus shared page/form components; only confirmed package records become published itinerary links, preventing fictional availability.
