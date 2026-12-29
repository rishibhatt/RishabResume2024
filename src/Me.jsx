/** Pixel portrait. The second image holds only the closed eyelids, and shows for a moment on hover, focus or tap. */
export default function Me() {
  return (
    <span className="me" aria-hidden="true">
      <img src="/me-pixel.webp" alt="" width="421" height="406" />
      <img src="/me-blink.webp" alt="" width="421" height="406" />
    </span>
  );
}
