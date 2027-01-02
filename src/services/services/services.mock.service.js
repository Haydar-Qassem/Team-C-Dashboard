import initialServices from "../../mock-data/services-page";

let services = [...initialServices];

const delay = (ms = 700) => new Promise((resolve) => setTimeout(resolve, ms));

export const getServices = async ({ search = "" } = {}) => {
  await delay();

  // comment out this line to test error state
  // throw Object.assign(new Error(), { response: { status: 503 } });

  const query = search.trim().toLowerCase();

  const filteredServices = services.filter((service) => {
    if (!query) return true;

    return (
      service.name.toLowerCase().includes(query) ||
      service.englishName.toLowerCase().includes(query)
    );
  });

  const activeCount = services.filter((service) => service.isActive).length;

  return {
    count: filteredServices.length,
    total_count: services.length,
    active_count: activeCount,
    paused_count: services.length - activeCount,
    results: filteredServices,
  };
};

export const createService = async (service) => {
  await delay();

  const nextId = Math.max(0, ...services.map((item) => Number(item.id))) + 1;

  const newService = {
    ...service,
    id: nextId,
  };

  services = [...services, newService];

  return newService;
};

export const updateService = async (id, updatedService) => {
  await delay();

  const existingService = services.find((service) => service.id === id);

  if (!existingService) {
    throw new Error("Service not found");
  }

  const result = {
    ...existingService,
    ...updatedService,
    id,
  };

  services = services.map((service) => (service.id === id ? result : service));

  return result;
};

export const toggleServiceStatus = async (id) => {
  await delay();

  const existingService = services.find((service) => service.id === id);

  if (!existingService) {
    throw new Error("Service not found");
  }

  const updatedService = {
    ...existingService,
    isActive: !existingService.isActive,
  };

  services = services.map((service) =>
    service.id === id ? updatedService : service,
  );

  return updatedService;
};
