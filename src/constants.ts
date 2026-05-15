export interface PortfolioItem {
  description: string;
  image: string;
}

export const PORTFOLIO_CATEGORIES = [
  "FAMILY SESSIONS",
  "BABY & BRIDAL SHOWERS",
  "SENIORS & GRADUATES",
  "MATERNITY SESSIONS",
  "BIRTHDAY PARTIES & CAKE SMASH",
  "IN HOME NEWBORN SESSIONS",
  "KIDS PORTRAITS",
  "MITZVAHS",
  "WEDDINGS",
  "CORPORATE EVENTS"
];

export const PORTFOLIO_DATA: Record<string, PortfolioItem> = {
  "FAMILY SESSIONS": {
    description: "DOCUMENTING THE GENUINE BOND BETWEEN LOVED ONES. We focus on the unposed moments—the laughter, the warm embraces, and the unique dynamics that make your family story your own.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDs5H2RjsFSXoY0FU1bRgef3GX0OvFkYPatOtYyZv7Tx5rGtceD9WpN33y5vvB5q8eRvtVkSanktT0ypfh_MEqJ6tQiBGHyVFwQNljwWEyB12XOtUiRTymryHWtxbY-KRkMg2XR0J0GXpYVVBtbPsl99AiJUxxLyhm156kBknel0wNUZk9cHiAGPPunqFZscZZWU0yYShX3UtIGxiQJRQEbw9iCR9XHHv3SFP3MfQ6MDuDufFh1R-6CsgRCx250Gl5KqBdfyVhRqbU"
  },
  "BABY & BRIDAL SHOWERS": {
    description: "LEGACY OF CELEBRATION. Whether it's a baby shower or a milestone anniversary, we preserve the laughter and togetherness of your most cherished events.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAab2FsCVOR81mTKJHTPw-6lWOiEJ4ER0rU1emPfmIjbITIJpm-awGyc5KRSJweX-m-Ga9ySk6wYoQEtbgcgzrRW3zPu0iDQKH5VooznUjz5_63vPJopSdk7n0J8cWyQKl4yVMqu3VDkCnJ3pBsQNS_4kkar-vJe4FfdBDVslWyo0haIZPnwsEQ00tOohtYF9wCckfkSwy-Ix9bVCY6Z9AE-DwC9fN0E4KamjIR-QbvnX4y_M9p-_BJWtuAxGV3MVFjENHeomtL7cU"
  },
  "SENIORS & GRADUATES": {
    description: "Authentic portraits that celebrate the achievements and dreams of our graduating seniors.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD90VkTfY-IjQrLXw6CM_KZl-UeivewL7OZJAMSexpiI7oy1zqFOiTBIKq-8rCSVRDnu1r2TolDOpq05kZYIvwuJpfSXxT0GLw8H-oE_MS75MGHeuW9NRM1W3VyKxYZOOWJAla9gk2Vupn5E7Hzm1rPM-SRJet3eagwhPvxj0bZVxDMld63khrG1HVhHdcOMeFRWhnpDwqpSWvlMm_1WhStMoR-sgdw8PXBNodMGgda4dMb8m3H7q_IFkTyK7w8HlPhpl9OSIVnvfI"
  },
  "MATERNITY SESSIONS": {
    description: "CELEBRATING THE RADIANCE OF NEW LIFE. Elegant and timeless portraits that capture the beauty and anticipation of motherhood.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtAlftYGu3S5d_rThlTcoTHK_3ribnU-CLBQjL-wzpsaGrx4AhT-E1xwTEhMJUs17fBhbcQn4KpJELJYowJa3WjODeCJWbvh5WjnxjwbEmF0ZYgf31nVvaJH4WA-Jt6EpRL5iXjYZuOM9wu8JMtdjk0mQVZJye6nvnQIODl4o6EpbkSrYbBdS8MNGrOoA6CeYnc2kJ-ufNADhHFmZs1PPa3ADuyHVZ9k3OJWP1Bm5WIPMqEckwgwf7VJBwAW-1376tJ89W8OeSMJ0"
  },
  "BIRTHDAY PARTIES & CAKE SMASH": {
    description: "CAPTURING MILESTONES IN MOTION. The joy of a first birthday or the excitement of a special celebration, documented with an eye for detail and candid emotion.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAb_zi-nSgr3GsNzN5kKBfL5rL7VGBIvfvdWWro5E9C4JjGbP6hqfBBuMLm3eEL-mmDE9l1lIniXvIcA7H8m9SHJj7g5jmFoBtvwFGShnLnkCiyo1V70CCKeQllbb7fqcBLYUUYYChjrL1zeOoRPugduvCV1rGdSNT5lK3-bT4z0e2x-Qj_YH6EjsqmmSBdKGg8R56m5rBrUu6B9DjoktmuLzbILLTmVuNQvxMm11svdXXJ8uqE4SA_AUEkJdSdJ5ulZ5r77grYcqs"
  },
  "IN HOME NEWBORN SESSIONS": {
    description: "PRESERVING THE FLEETING NEWNESS OF LIFE. Quiet mornings, soft wraps, and the gentle features of your newest addition, captured with a minimalist and ethereal touch.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtqtnpAGtwkP--cG1BymmcXoJalNEnyLr73EH3wwLwoud5LUgDoCnq14Gnar9eihUcq4phHBUJYVTRbYqYvAgDHUZqMfhRWz4x2QnV8gUKkUz1LvxTkUDHG-EtR_qfqoYNIr5SPbjxZ3i89gL-4JpBeyctjPinAAvYGH-RhKmTloiYdYA0N1kYZPKZVAZG4BYtTvgxh_NVVYVuGU9whHDdZi6Z741mhTwZ3dfliSIXT_qI5HOOaWHQBV06fneggSIVx90Na77SqX0"
  },
  "KIDS PORTRAITS": {
    description: "CELEBRATING INDIVIDUALITY AND WONDER. From toothless grins to thoughtful stares, our portraits focus on the personality of childhood in a natural, uncluttered setting.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEVKGyHBtnvLP2JsqC7tvG1HKCQbBd-EytPLkmu6TGGnfh571YzFLwxLKMGaWwN562so_1vjKFm_32ggxBO6NUZRSEQFeF1FR0fAZQUb3l7ATsciTAk9cMWxMHymRbLtSwCZGDVdCEtvQ0O_qKEzHJiFeyFY-Zke2egUKs9qr280r82UD8Anu5QBW478BwbCuT2cemTp_OgzJPKT3qdIFl_niuPs_GzYAOzeZwAI8YQEmPR-JbyKmNZYJMVWKv_wLpvhHaSby1SLU"
  },
  "MITZVAHS": {
    description: "While my primary focus is on family and newborn milestones, I accept a select number of special events each year. To ensure every celebration receives my full creative devotion, I would love to connect and hear more about the vision you have for your day.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDru20c0mpTqUrwAvIOWD997hdcSjwhH6KqitvmxK6Ixtsd7a_Gzwu5OJweiIeuyah_b2K42vLW8E3TnLpHZovIgFUvUQlXh2hP_Guh6nwxEoBhzQGtaUj0z3D6pOO7aQE0vD6O9KpZPvqRIOMocpGZbeM6IxUr8tOHIsCaHAZdhPLucg_zJY3zNg4OwtaD0P9O8-m-Xgp2ISMyidtJHdZwadYZLP9eQ1gC7kC5noZjHEbOhE07hvOYVVTcXpTG85ofn4ZXNs0Vry0"
  },
  "WEDDINGS": {
    description: "While my primary focus is on family and newborn milestones, I accept a select number of special events each year. To ensure every celebration receives my full creative devotion, I would love to connect and hear more about the vision you have for your day.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtAlftYGu3S5d_rThlTcoTHK_3ribnU-CLBQjL-wzpsaGrx4AhT-E1xwTEhMJUs17fBhbcQn4KpJELJYowJa3WjODeCJWbvh5WjnxjwbEmF0ZYgf31nVvaJH4WA-Jt6EpRL5iXjYZuOM9wu8JMtdjk0mQVZJye6nvnQIODl4o6EpbkSrYbBdS8MNGrOoA6CeYnc2kJ-ufNADhHFmZs1PPa3ADuyHVZ9k3OJWP1Bm5WIPMqEckwgwf7VJBwAW-1376tJ89W8OeSMJ0"
  },
  "CORPORATE EVENTS": {
    description: "While my primary focus is on family and newborn milestones, I accept a select number of special events each year. To ensure every celebration receives my full creative devotion, I would love to connect and hear more about the vision you have for your day.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAab2FsCVOR81mTKJHTPw-6lWOiEJ4ER0rU1emPfmIjbITIJpm-awGyc5KRSJweX-m-Ga9ySk6wYoQEtbgcgzrRW3zPu0iDQKH5VooznUjz5_63vPJopSdk7n0J8cWyQKl4yVMqu3VDkCnJ3pBsQNS_4kkar-vJe4FfdBDVslWyo0haIZPnwsEQ00tOohtYF9wCckfkSwy-Ix9bVCY6Z9AE-DwC9fN0E4KamjIR-QbvnX4y_M9p-_BJWtuAxGV3MVFjENHeomtL7cU"
  }
};
