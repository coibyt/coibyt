/** The short links clients send: varaaai.com/r/<linkKey>, or /r/<linkKey>/<end of the service id>
 * for one service. They open the invite page (src/app/r), which leads on to booking. */
export const SERVICE_TAIL = 6;

export function shareShortLink(base: string, linkKey: string, serviceId?: string | null, locale?: string) {
  return `${base}/r/${linkKey}${serviceId ? `/${serviceId.slice(-SERVICE_TAIL)}` : ""}${locale ? `?locale=${locale}` : ""}`;
}
