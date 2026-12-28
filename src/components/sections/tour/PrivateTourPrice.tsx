import { getPrivateTourPrice, PRICE_GROUP_SIZE } from "@/data/privateTourPrices";

type PrivateTourPriceProps = {
  slug: string;
  price: number | string | null;
};

export default function PrivateTourPrice({
  slug,
  price,
}: PrivateTourPriceProps): React.JSX.Element | null {
  const details = getPrivateTourPrice(slug);

  if (!details || !price) {
    return null;
  }

  return (
    <section aria-labelledby="tour-price" className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6">
        <h2
          id="tour-price"
          className="text-2xl font-bold text-primary sm:text-3xl"
        >
          {details.name}: Price
        </h2>

        <div className="mt-5 space-y-4 text-base leading-7 text-text-secondary">
          <p>
            This private tour costs{" "}
            <strong className="font-semibold text-heading">
              €{price} per person for a group of {PRICE_GROUP_SIZE}
            </strong>
            . {details.includes}
          </p>

          <ul className="list-disc space-y-2 pl-5 marker:text-primary">
            <li>
              <strong className="font-semibold text-heading">
                {PRICE_GROUP_SIZE + 1} people or more:
              </strong>{" "}
              the price per person goes down.
            </li>
            <li>
              <strong className="font-semibold text-heading">
                2 or 3 people:
              </strong>{" "}
              the price per person is higher, because fewer people share the car
              and driver.
            </li>
          </ul>

          <p>
            {details.alsoChanges} Send us your date and the number of people on
            WhatsApp, and we&apos;ll give you the exact price.
          </p>
        </div>
      </div>
    </section>
  );
}
