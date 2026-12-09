export function createJokerService(jokerRepository) {
    return {
        getAll(){
            return jokerRepository.getAllJokers();
        },

        getById(id){
            return jokerRepository.getJokerById(id);
        }
    };
}