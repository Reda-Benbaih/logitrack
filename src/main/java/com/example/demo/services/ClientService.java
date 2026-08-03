package com.example.demo.services;

import com.example.demo.DTO.request.ClientRequestDTO;
import com.example.demo.DTO.response.ClientResponseDTO;
import com.example.demo.mapper.ClientMapper;
import com.example.demo.model.Client;
import com.example.demo.repositories.ClientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class ClientService {
    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private ClientMapper clientMapper;

    public ClientResponseDTO saveClient(ClientRequestDTO request) {
        Client client = clientMapper.toEntity(request);
        Client savedClient = clientRepository.save(client);
        return clientMapper.toDTO(savedClient);
    }

    public ClientResponseDTO updateClient(int id, ClientRequestDTO request) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client non trouvé avec l'id : " + id));
        clientMapper.updateEntityFromDTO(request, client);
        Client savedClient = clientRepository.save(client);
        return clientMapper.toDTO(savedClient);
    }

    public Page<ClientResponseDTO> getAllClients(Pageable pageable) {
        return clientRepository.findAll(pageable).map(clientMapper::toDTO);
    }

    public Page<ClientResponseDTO> searchClientsByName(String name, Pageable pageable) {
        return clientRepository.findByNameContainingIgnoreCase(name, pageable).map(clientMapper::toDTO);
    }

    public ClientResponseDTO getClientById(int id) {
        return clientRepository.findById(id)
                .map(clientMapper::toDTO)
                .orElse(null);
    }

    public void deleteClient(int id) {
        clientRepository.deleteById(id);
    }
}